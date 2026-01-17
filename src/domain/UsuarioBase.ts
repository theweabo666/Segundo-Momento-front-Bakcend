// Momento 2 - BackEnd
// Clase ABSTRACTA para definir un comportamiento comun (contrato)

export abstract class UsuarioBase {
  public readonly username: string;
  protected readonly role: string;

  constructor(username: string, role: string) {
    this.username = username;
    this.role = role;
  }

  // Metodo comun
  public getRole(): string {
    return this.role;
  }

  // Polimorfismo: cada subclase implementa a su manera
  public abstract getPermisos(): string[];

  // Metodo que puede ser sobreescrito (polimorfismo)
  public saludo(): string {
    return `Hola, ${this.username}.`;
  }

  public resumen(): string {
    return `${this.saludo()} (rol: ${this.role})`;
  }
}
