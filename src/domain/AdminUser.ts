import { UsuarioBase } from "./UsuarioBase.js";

// Subclase (clase derivada) usando extends
export class AdminUser extends UsuarioBase {
  private readonly adminCode: string;

  constructor(username: string) {
    // Se evidencia el uso de super()
    super(username, "admin");
    this.adminCode = "ADM-001";
  }

  // Polimorfismo: implementacion especifica
  public override getPermisos(): string[] {
    return ["READ", "WRITE", "DELETE", "MANAGE_USERS"];
  }

  // Polimorfismo por sobreescritura
  public override saludo(): string {
    return `👑 Hola Admin ${this.username}.`;
  }

  public getAdminCode(): string {
    return this.adminCode;
  }
}
