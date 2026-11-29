
const API_URL = 'http://localhost:8080/api/interacoes';

export type InteractionType =
  | 'screen_view'
  | 'exhibition_open'
  | 'content_open'
  | 'challenge_answer'
  | 'challenge_complete';

export interface InteractionEvent {
  id: string;
  sessionId: string;
  type: InteractionType;
  screen: string;
  timestamp: string;
  details?: Record<string, unknown>;
}

let currentSessionId: string | null = null;

let writeQueue: Promise<void> = Promise.resolve();

// Inicia uma nova sessão de uso do aplicativo.
export function startSession(): string {
  currentSessionId = `session-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 9)}`;

  return currentSessionId;
}

// Registra uma interação do visitante na API.
export function trackEvent(
  type: InteractionType,
  screen: string,
  details?: Record<string, unknown>,
): Promise<void> {
  const operation = writeQueue.then(async () => {
    if (!currentSessionId) {
      startSession();
    }

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sessionId: currentSessionId,
        type,
        screen,
        details,
      }),
    });

    if (!response.ok) {
      throw new Error(
        `Erro ao registrar interação: ${response.status}`,
      );
    }
  });

  // Mantém a fila funcionando mesmo se um registro falhar.
  writeQueue = operation.catch((error) => {
    console.error('Erro ao registrar interação:', error);
  });

  return operation;
}

// Consulta todos os registros salvos na API.
export async function getEvents(): Promise<InteractionEvent[]> {
  await writeQueue;

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(
      `Erro ao consultar interações: ${response.status}`,
    );
  }

  return response.json();
}

// Apaga as interações da sessão atual na API.
export async function clearEvents(): Promise<void> {
  await writeQueue;

  if (!currentSessionId) {
    return;
  }

  const response = await fetch(
    `${API_URL}/sessao/${encodeURIComponent(currentSessionId)}`,
    {
      method: 'DELETE',
    },
  );

  if (!response.ok) {
    throw new Error(
      `Erro ao limpar interações: ${response.status}`,
    );
  }
}
