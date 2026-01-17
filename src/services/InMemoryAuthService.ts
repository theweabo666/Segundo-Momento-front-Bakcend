import { AdminUser } from "../domain/AdminUser.js";
import { StudentUser } from "../domain/StudentUser.js";
import type { AuthProvider, AuthResult } from "./AuthProvider.js";

// Se evidencia implements (interfaz) + polimorfismo (retorna UsuarioBase)
export class InMemoryAuthService implements AuthProvider {
  // Credenciales de ejemplo
  private readonly USERS = {
    admin: { password: "1234", role: "admin" },
    user: { password: "abcd", role: "usuario" }
  };

  public validate(username: string, password: string, role: string): AuthResult {
    const record = (this.USERS as any)[username];
    if (!record) {
      return { ok: false, message: "Usuario no existe." };
    }

    const passOk = record.password === password;
    const roleOk = record.role === role;

    if (!passOk || !roleOk) {
      return { ok: false, message: "Credenciales o rol incorrectos." };
    }

    // Polimorfismo: la variable es 'UsuarioBase' por el tipo, pero la instancia cambia.
    const user = role === "admin" ? new AdminUser(username) : new StudentUser(username, 2);

    return {
      ok: true,
      message: "Login correcto.",
      user
    };
  }
}
