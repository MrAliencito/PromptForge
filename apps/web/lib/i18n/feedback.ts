import { Prisma } from "@prisma/client";
import { ZodError, type ZodErrorMap } from "zod";

import type { Locale } from "@/lib/i18n";

type LocalizedText = Record<Locale, string>;

const genericErrorMessage: LocalizedText = {
  es: "No pudimos completar la solicitud. Revisa los datos e inténtalo otra vez.",
  en: "We couldn't complete the request. Review the input and try again."
};

const resourceNotFoundMessage: LocalizedText = {
  es: "No encontramos el recurso solicitado dentro de tu workspace.",
  en: "We couldn't find that resource inside your workspace."
};

const directMessageMap = new Map<string, LocalizedText>([
  [
    "An account with this email or username already exists.",
    {
      es: "Ya existe una cuenta con ese email o nombre de usuario.",
      en: "An account with this email or username already exists."
    }
  ],
  [
    "Invalid credentials.",
    {
      es: "Las credenciales no son válidas.",
      en: "Invalid credentials."
    }
  ],
  [
    "Demo user not found. Run the seed script first.",
    {
      es: "No encontramos el usuario demo. Ejecuta primero el seed del proyecto.",
      en: "Demo user not found. Run the seed script first."
    }
  ],
  [
    "This reset link is invalid or has expired.",
    {
      es: "Este enlace de recuperación es inválido o ya venció.",
      en: "This reset link is invalid or has expired."
    }
  ],
  [
    "That username is already taken.",
    {
      es: "Ese nombre de usuario ya está en uso.",
      en: "That username is already taken."
    }
  ],
  [
    "Workspace not found.",
    {
      es: "No encontramos el workspace activo.",
      en: "Workspace not found."
    }
  ],
  [
    "Workspace context is missing.",
    {
      es: "Falta el contexto del workspace para completar esta operación.",
      en: "Workspace context is missing."
    }
  ],
  [
    "Prompt access denied.",
    {
      es: "No tienes acceso al prompt solicitado.",
      en: "Prompt access denied."
    }
  ],
  [
    "Resource access denied.",
    {
      es: "No tienes permisos para acceder a ese recurso.",
      en: "Resource access denied."
    }
  ],
  [
    "Search failed.",
    {
      es: "La búsqueda no pudo completarse.",
      en: "Search failed."
    }
  ],
  [
    "Unable to run prompt.",
    {
      es: "No pudimos ejecutar el prompt.",
      en: "Unable to run prompt."
    }
  ],
  [
    "Unable to start evaluation.",
    {
      es: "No pudimos iniciar la evaluación.",
      en: "Unable to start evaluation."
    }
  ],
  [
    "Run failed.",
    {
      es: "La corrida no pudo completarse.",
      en: "Run failed."
    }
  ],
  [
    "Evaluation failed.",
    {
      es: "La evaluación no pudo completarse.",
      en: "Evaluation failed."
    }
  ],
  [
    "Missing origin header.",
    {
      es: "La solicitud fue bloqueada porque falta el origen.",
      en: "The request was blocked because the origin header is missing."
    }
  ],
  [
    "Untrusted request origin.",
    {
      es: "La solicitud fue bloqueada porque el origen no es de confianza.",
      en: "The request was blocked because the origin is not trusted."
    }
  ],
  [
    "Rate limit exceeded. Please wait a moment and try again.",
    {
      es: "Llegaste al límite temporal. Espera un momento y vuelve a intentarlo.",
      en: "Rate limit exceeded. Please wait a moment and try again."
    }
  ],
  [
    "Guest demo mode is read-only. Sign in or register to save changes.",
    {
      es: "El modo demo como invitado es solo lectura. Inicia sesión o crea una cuenta para guardar cambios.",
      en: "Guest demo mode is read-only. Sign in or register to save changes."
    }
  ],
  [
    "Admin access required.",
    {
      es: "Necesitas permisos de administración para realizar esta acción.",
      en: "Admin access required."
    }
  ],
  [
    "OpenAI-compatible adapter requires OPENAI_BASE_URL and OPENAI_API_KEY.",
    {
      es: "El adapter compatible con OpenAI requiere OPENAI_BASE_URL y OPENAI_API_KEY.",
      en: "OpenAI-compatible adapter requires OPENAI_BASE_URL and OPENAI_API_KEY."
    }
  ],
  [
    "Something went wrong.",
    genericErrorMessage
  ],
  [
    "Welcome to PromptForge.",
    {
      es: "Te damos la bienvenida a PromptForge.",
      en: "Welcome to PromptForge."
    }
  ],
  [
    "Signed in.",
    {
      es: "Sesión iniciada.",
      en: "Signed in."
    }
  ],
  [
    "Demo mode enabled.",
    {
      es: "Modo demo habilitado.",
      en: "Demo mode enabled."
    }
  ],
  [
    "Signed out.",
    {
      es: "Sesión cerrada.",
      en: "Signed out."
    }
  ],
  [
    "If the account exists, a reset link is ready.",
    {
      es: "Si la cuenta existe, el enlace de recuperación ya está listo.",
      en: "If the account exists, a reset link is ready."
    }
  ],
  [
    "If the account exists, password reset instructions have been queued.",
    {
      es: "Si la cuenta existe, ya se prepararon las instrucciones para restablecer la contraseña.",
      en: "If the account exists, password reset instructions have been queued."
    }
  ],
  [
    "Reset link generated.",
    {
      es: "Enlace de recuperación generado.",
      en: "Reset link generated."
    }
  ],
  [
    "Password updated.",
    {
      es: "La contraseña fue actualizada.",
      en: "Password updated."
    }
  ],
  [
    "Profile updated.",
    {
      es: "Perfil actualizado.",
      en: "Profile updated."
    }
  ],
  [
    "Project created.",
    {
      es: "Proyecto creado.",
      en: "Project created."
    }
  ],
  [
    "Collection created.",
    {
      es: "Colección creada.",
      en: "Collection created."
    }
  ],
  [
    "Prompt created.",
    {
      es: "Prompt creado.",
      en: "Prompt created."
    }
  ],
  [
    "Version saved.",
    {
      es: "Versión guardada.",
      en: "Version saved."
    }
  ],
  [
    "Version restored.",
    {
      es: "Versión restaurada.",
      en: "Version restored."
    }
  ],
  [
    "Prompt duplicated.",
    {
      es: "Prompt duplicado.",
      en: "Prompt duplicated."
    }
  ],
  [
    "Prompt deleted.",
    {
      es: "Prompt eliminado.",
      en: "Prompt deleted."
    }
  ],
  [
    "Removed from favorites.",
    {
      es: "Se quitó de favoritos.",
      en: "Removed from favorites."
    }
  ],
  [
    "Added to favorites.",
    {
      es: "Se agregó a favoritos.",
      en: "Added to favorites."
    }
  ],
  [
    "Share link created.",
    {
      es: "Enlace para compartir creado.",
      en: "Share link created."
    }
  ],
  [
    "Prompt reported.",
    {
      es: "Prompt reportado.",
      en: "Prompt reported."
    }
  ],
  [
    "Dataset created.",
    {
      es: "Dataset creado.",
      en: "Dataset created."
    }
  ],
  [
    "Dataset row added.",
    {
      es: "Fila del dataset agregada.",
      en: "Dataset row added."
    }
  ],
  [
    "Manual score updated.",
    {
      es: "Puntaje manual actualizado.",
      en: "Manual score updated."
    }
  ],
  [
    "Prompt hidden from public surfaces.",
    {
      es: "El prompt fue ocultado de las superficies públicas.",
      en: "Prompt hidden from public surfaces."
    }
  ],
  [
    "Prompt restored.",
    {
      es: "Prompt restaurado.",
      en: "Prompt restored."
    }
  ],
  [
    "Report resolved.",
    {
      es: "Reporte resuelto.",
      en: "Report resolved."
    }
  ],
  [
    "User role updated.",
    {
      es: "Rol de usuario actualizado.",
      en: "User role updated."
    }
  ]
]);

const patternMap: Array<{
  pattern: RegExp;
  format(match: RegExpMatchArray, locale: Locale): string;
}> = [
  {
    pattern: /^(?<name>.+) created a new workspace\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `${match.groups?.name ?? "La persona usuaria"} creó un workspace nuevo.`
        : `${match.groups?.name ?? "The user"} created a new workspace.`
  },
  {
    pattern: /^(?<name>.+) updated their profile\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `${match.groups?.name ?? "La persona usuaria"} actualizó su perfil.`
        : `${match.groups?.name ?? "The user"} updated their profile.`
  },
  {
    pattern: /^(?<name>.+) project created\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `Se creó el proyecto ${match.groups?.name ?? "sin nombre"}.`
        : `${match.groups?.name ?? "Untitled"} project created.`
  },
  {
    pattern: /^(?<name>.+) collection created\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `Se creó la colección ${match.groups?.name ?? "sin nombre"}.`
        : `${match.groups?.name ?? "Untitled"} collection created.`
  },
  {
    pattern: /^(?<name>.+) dataset created\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `Se creó el dataset ${match.groups?.name ?? "sin nombre"}.`
        : `${match.groups?.name ?? "Untitled"} dataset created.`
  },
  {
    pattern: /^(?<title>.+) prompt created\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `Se creó el prompt ${match.groups?.title ?? "sin título"}.`
        : `${match.groups?.title ?? "Untitled"} prompt created.`
  },
  {
    pattern: /^(?<title>.+) updated to v(?<version>\d+)\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `${match.groups?.title ?? "El prompt"} se actualizó a la versión ${match.groups?.version ?? "?"}.`
        : `${match.groups?.title ?? "The prompt"} updated to v${match.groups?.version ?? "?"}.`
  },
  {
    pattern: /^(?<title>.+) restored from v(?<version>\d+)\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `${match.groups?.title ?? "El prompt"} se restauró desde la versión ${match.groups?.version ?? "?"}.`
        : `${match.groups?.title ?? "The prompt"} restored from v${match.groups?.version ?? "?"}.`
  },
  {
    pattern: /^Restored from v(?<version>\d+)$/,
    format: (match, locale) =>
      locale === "es" ? `Restaurado desde la versión ${match.groups?.version ?? "?"}` : `Restored from v${match.groups?.version ?? "?"}`
  },
  {
    pattern: /^Duplicated from (?<title>.+)$/,
    format: (match, locale) =>
      locale === "es"
        ? `Duplicado desde ${match.groups?.title ?? "otro prompt"}`
        : `Duplicated from ${match.groups?.title ?? "another prompt"}`
  },
  {
    pattern: /^(?<title>.+) shared publicly\.$/,
    format: (match, locale) =>
      locale === "es"
        ? `${match.groups?.title ?? "El prompt"} se compartió públicamente.`
        : `${match.groups?.title ?? "The prompt"} shared publicly.`
  }
];

function translateKnownMessage(message: string, locale: Locale) {
  const direct = directMessageMap.get(message);

  if (direct) {
    return direct[locale];
  }

  for (const entry of patternMap) {
    const match = message.match(entry.pattern);

    if (match) {
      return entry.format(match, locale);
    }
  }

  return message;
}

function formatValidationMessage(issue: Record<string, unknown>, locale: Locale, fallback: string) {
  const required =
    locale === "es" ? "Este campo es obligatorio." : "This field is required.";
  const invalidType =
    locale === "es" ? "El valor ingresado no es válido." : "The provided value is invalid.";
  const invalidFormat =
    locale === "es" ? "El formato ingresado no es válido." : "The provided format is invalid.";

  switch (issue.code) {
    case "invalid_type":
      return issue.received === "undefined" || issue.received === "null" ? required : invalidType;
    case "invalid_string":
      if (issue.validation === "email") {
        return locale === "es" ? "Ingresa un email válido." : "Enter a valid email address.";
      }

      return invalidFormat;
    case "invalid_enum_value":
    case "invalid_value":
      return locale === "es" ? "Selecciona una opción válida." : "Select a valid option.";
    case "too_small":
      if (issue.type === "string") {
        return locale === "es"
          ? `Debe tener al menos ${issue.minimum} caracteres.`
          : `Must be at least ${issue.minimum} characters.`;
      }

      if (issue.type === "array") {
        return locale === "es"
          ? `Agrega al menos ${issue.minimum} elemento(s).`
          : `Add at least ${issue.minimum} item(s).`;
      }

      return locale === "es"
        ? `Debe ser mayor o igual a ${issue.minimum}.`
        : `Must be greater than or equal to ${issue.minimum}.`;
    case "too_big":
      if (issue.type === "string") {
        return locale === "es"
          ? `Debe tener como máximo ${issue.maximum} caracteres.`
          : `Must be at most ${issue.maximum} characters.`;
      }

      if (issue.type === "array") {
        return locale === "es"
          ? `No puede tener más de ${issue.maximum} elemento(s).`
          : `Cannot contain more than ${issue.maximum} item(s).`;
      }

      return locale === "es"
        ? `Debe ser menor o igual a ${issue.maximum}.`
        : `Must be less than or equal to ${issue.maximum}.`;
    case "invalid_union":
    case "invalid_literal":
    case "custom":
      return invalidFormat;
    default:
      return translateKnownMessage(fallback, locale);
  }
}

export function translateFeedbackMessage(message: string, locale: Locale) {
  return translateKnownMessage(message, locale);
}

export function translateValidationMessage(message: string | undefined, locale: Locale) {
  if (!message) {
    return message;
  }

  if (message === "Required") {
    return locale === "es" ? "Este campo es obligatorio." : "This field is required.";
  }

  if (message === "Invalid email") {
    return locale === "es" ? "Ingresa un email válido." : "Enter a valid email address.";
  }

  const minStringMatch = message.match(/^String must contain at least (\d+) character\(s\)$/);
  if (minStringMatch) {
    return locale === "es"
      ? `Debe tener al menos ${minStringMatch[1]} caracteres.`
      : `Must be at least ${minStringMatch[1]} characters.`;
  }

  const maxStringMatch = message.match(/^String must contain at most (\d+) character\(s\)$/);
  if (maxStringMatch) {
    return locale === "es"
      ? `Debe tener como máximo ${maxStringMatch[1]} caracteres.`
      : `Must be at most ${maxStringMatch[1]} characters.`;
  }

  if (message === "Invalid") {
    return locale === "es" ? "El formato ingresado no es válido." : "The provided format is invalid.";
  }

  return translateKnownMessage(message, locale);
}

export function createLocalizedZodErrorMap(locale: Locale): ZodErrorMap {
  return (issue, ctx) => ({
    message: formatValidationMessage(issue as unknown as Record<string, unknown>, locale, ctx.defaultError)
  });
}

export function formatLocalizedError(error: unknown, locale: Locale, fallback?: string) {
  if (error instanceof ZodError) {
    return error.issues
      .map((issue) => formatValidationMessage(issue as unknown as Record<string, unknown>, locale, issue.message))
      .filter(Boolean)
      .join(" ");
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
    return resourceNotFoundMessage[locale];
  }

  if (error instanceof Error) {
    const translated = translateKnownMessage(error.message, locale);
    return translated === error.message && !directMessageMap.has(error.message) ? fallback ?? genericErrorMessage[locale] : translated;
  }

  return fallback ?? genericErrorMessage[locale];
}
