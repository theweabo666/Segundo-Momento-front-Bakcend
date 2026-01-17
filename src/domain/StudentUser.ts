import { UsuarioBase } from "./UsuarioBase.js";

export class StudentUser extends UsuarioBase {
  public readonly level: number;

  constructor(username: string, level: number = 1) {
    super(username, "usuario");
    this.level = level;
  }

  public override getPermisos(): string[] {
    return ["READ", "PLAY", "VIEW_SCORES"];
  }

  public override saludo(): string {
    return `🎓 Hola ${this.username}, listo para aprender.`;
  }
}
