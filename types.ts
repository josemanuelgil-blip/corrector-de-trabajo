
export interface FileData {
  name: string;
  type: string;
  data: string; // base64
}

export enum EvaluationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}

export interface EvaluationResult {
  alumno: string;
  calificacion: number;
  justificacion: string;
  originalidad: 'Original' | 'Copia literal detectada';
  mensajePersonalizado: string;
  formatoSalidaObligatorio: string;
}

export interface AppState {
  rubrica: FileData | null;
  apuntes: FileData | null;
  trabajo: FileData | null;
  status: EvaluationStatus;
  result: EvaluationResult | null;
  error: string | null;
}
