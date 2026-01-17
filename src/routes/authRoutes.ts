import { Router } from "express";
import { InMemoryAuthService } from "../services/InMemoryAuthService.js";
import { AdminUser } from "../domain/AdminUser.js";
import { StudentUser } from "../domain/StudentUser.js";
import type { UsuarioBase } from "../domain/UsuarioBase.js";

const router = Router();
const authService = new InMemoryAuthService();

router.post("/login", (req, res) => {
  const { username, password, role } = req.body ?? {};

  if (typeof username !== "string" || typeof password !== "string" || typeof role !== "string") {
    return res.status(400).json({ ok: false, message: "Body invalido. Envia {username, password, role}." });
  }

  const result = authService.validate(username.trim(), password, role);

  if (!result.ok) {
    return res.status(401).json({ ok: false, message: result.message });
  }

  // Polimorfismo: saludo() y getPermisos() dependen de la subclase real
  const user = result.user;
  return res.json({
    ok: true,
    message: result.message,
    user: {
      username: user.username,
      role: user.getRole(),
      resumen: user.resumen(),
      permisos: user.getPermisos()
    }
  });
});

router.get("/demo-polimorfismo", (_req, res) => {
  // Arreglo tipado como UsuarioBase pero con instancias distintas (polimorfismo)
  const users: UsuarioBase[] = [
    new AdminUser("admin"),
    new StudentUser("user", 3)
  ];

  const mapped = users.map(u => ({
    username: u.username,
    role: u.getRole(),
    saludo: u.saludo(),
    permisos: u.getPermisos()
  }));

  return res.json({ ok: true, data: mapped });
});

export default router;
