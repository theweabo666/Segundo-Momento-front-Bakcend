import type { UsuarioBase } from "../domain/UsuarioBase.js";

// INTERFAZ: define un contrato. Se usara con implements.
export interface AuthProvider {
  validate(username: string, password: string, role: string): AuthResult;
}

export type AuthResult =
  | { ok: true; message: string; user: UsuarioBase }
  | { ok: false; message: string };
