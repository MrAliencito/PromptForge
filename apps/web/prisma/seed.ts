import bcrypt from "bcryptjs";

import { MembershipRole, PrismaClient, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("PromptForge123!", 10);

  await prisma.report.deleteMany();
  await prisma.activityEvent.deleteMany();
  await prisma.shareSnapshot.deleteMany();
  await prisma.evalResult.deleteMany();
  await prisma.evalRun.deleteMany();
  await prisma.datasetRow.deleteMany();
  await prisma.dataset.deleteMany();
  await prisma.run.deleteMany();
  await prisma.promptFavorite.deleteMany();
  await prisma.promptVersion.deleteMany();
  await prisma.prompt.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.project.deleteMany();
  await prisma.workspaceMember.deleteMany();
  await prisma.session.deleteMany();
  await prisma.passwordResetToken.deleteMany();
  await prisma.workspace.deleteMany();
  await prisma.user.deleteMany();

  const [admin, demo, maker] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Operador Admin",
        username: "admin",
        email: "admin@promptforge.dev",
        passwordHash,
        role: UserRole.ADMIN,
        headline: "Mantiene la galería pública y la cola de moderación",
        bio: "Cuenta operativa de la plataforma para revisar contenido público y probar flujos de administración.",
        completedOnboarding: true
      }
    }),
    prisma.user.create({
      data: {
        name: "Nova Builder",
        username: "demo",
        email: "demo@promptforge.dev",
        passwordHash,
        role: UserRole.USER,
        headline: "Builder de producto enfocado en flujos con IA",
        bio: "Curador de sistemas de prompts, datasets de evaluación y una galería pública cuidada para el workspace demo.",
        completedOnboarding: true
      }
    }),
    prisma.user.create({
      data: {
        name: "Iris Maker",
        username: "iris-maker",
        email: "maker@promptforge.dev",
        passwordHash,
        role: UserRole.USER,
        headline: "Construye copilotos de soporte y automatizaciones operativas",
        bio: "Colaboradora secundaria en el workspace seed para que la actividad inicial se vea viva.",
        completedOnboarding: true
      }
    })
  ]);

  const workspace = await prisma.workspace.create({
    data: {
      name: "Nova Labs",
      slug: "nova-labs",
      description: "Un estudio de producto con IA para copilotos de soporte, automatizaciones de growth y flujos de calidad de prompts.",
      accent: "cyan",
      ownerId: demo.id,
      memberships: {
        create: [
          { userId: demo.id, role: MembershipRole.OWNER },
          { userId: maker.id, role: MembershipRole.EDITOR },
          { userId: admin.id, role: MembershipRole.VIEWER }
        ]
      }
    }
  });

  const [supportProject, growthProject, researchProject] = await Promise.all([
    prisma.project.create({
      data: {
        workspaceId: workspace.id,
        name: "Copiloto de Soporte",
        slug: "copiloto-soporte",
        description: "Prompts para soporte con alta empatía, recuperación de escalaciones y síntesis de casos.",
        color: "cyan",
        icon: "sparkles"
      }
    }),
    prisma.project.create({
      data: {
        workspaceId: workspace.id,
        name: "Sistemas de Growth",
        slug: "sistemas-growth",
        description: "Experimentos para correos de onboarding, mensajes de ciclo de vida y copy de lanzamiento.",
        color: "pink",
        icon: "rocket"
      }
    }),
    prisma.project.create({
      data: {
        workspaceId: workspace.id,
        name: "Mesa de Investigación",
        slug: "mesa-investigacion",
        description: "Prompts de síntesis extensa y estrategia de producto para notas semanales de decisión.",
        color: "violet",
        icon: "scan-search"
      }
    })
  ]);

  const [supportCollection, launchCollection, evalCollection] = await Promise.all([
    prisma.collection.create({
      data: {
        workspaceId: workspace.id,
        projectId: supportProject.id,
        name: "Escalaciones",
        description: "Prompts optimizados para conversaciones de soporte empáticas pero decididas.",
        icon: "badge-alert"
      }
    }),
    prisma.collection.create({
      data: {
        workspaceId: workspace.id,
        projectId: growthProject.id,
        name: "Copy de Lanzamiento",
        description: "Experimentos de mensaje para lanzamientos de funcionalidades y páginas de producto.",
        icon: "megaphone"
      }
    }),
    prisma.collection.create({
      data: {
        workspaceId: workspace.id,
        projectId: researchProject.id,
        name: "Notas de Evaluación",
        description: "Prompts usados para resumir resultados de evals y registros de decisiones.",
        icon: "notebook-tabs"
      }
    })
  ]);

  const supportPrompt = await prisma.prompt.create({
    data: {
      workspaceId: workspace.id,
      projectId: supportProject.id,
      collectionId: supportCollection.id,
      createdById: demo.id,
      title: "Concierge de recuperación para escalaciones",
      slug: "concierge-recuperacion-escalaciones",
      summary: "Prompt de soporte con alta empatía que calma a la persona usuaria, explica la falla y ofrece próximos pasos claros.",
      systemPrompt: "Eres la líder senior de soporte al cliente. Mantén un tono calmo, práctico y premium.",
      userPrompt:
        "Redacta una respuesta para una clienta frustrada. Reconoce el problema, ofrece dos caminos concretos de recuperación y pide los datos faltantes en una lista breve.",
      tags: "soporte,produccion,alta-empatia",
      parametersJson: JSON.stringify({ temperature: 0.6, maxTokens: 600, topP: 1 }),
      isPublic: true,
      latestVersion: 3,
      versions: {
        create: [
          {
            version: 1,
            title: "Concierge de recuperación para escalaciones",
            systemPrompt: "Eres un agente de soporte útil.",
            userPrompt: "Responde a una clienta molesta y resuelve el problema.",
            parametersJson: JSON.stringify({ temperature: 0.7, maxTokens: 512, topP: 1 }),
            changeNote: "Borrador inicial",
            createdById: demo.id
          },
          {
            version: 2,
            title: "Concierge de recuperación para escalaciones",
            systemPrompt: "Eres la líder senior de soporte al cliente. Usa un tono calmo y premium.",
            userPrompt:
              "Redacta una respuesta para una clienta frustrada. Reconoce el problema, explica la causa probable y ofrece un siguiente paso claro.",
            parametersJson: JSON.stringify({ temperature: 0.65, maxTokens: 560, topP: 1 }),
            changeNote: "Se agregó un tono premium y una recuperación más clara",
            createdById: maker.id
          },
          {
            version: 3,
            title: "Concierge de recuperación para escalaciones",
            systemPrompt: "Eres la líder senior de soporte al cliente. Mantén un tono calmo, práctico y premium.",
            userPrompt:
              "Redacta una respuesta para una clienta frustrada. Reconoce el problema, ofrece dos caminos concretos de recuperación y pide los datos faltantes en una lista breve.",
            parametersJson: JSON.stringify({ temperature: 0.6, maxTokens: 600, topP: 1 }),
            changeNote: "Se mejoró la estructura y la recuperación de doble camino",
            createdById: demo.id
          }
        ]
      }
    }
  });

  const launchPrompt = await prisma.prompt.create({
    data: {
      workspaceId: workspace.id,
      projectId: growthProject.id,
      collectionId: launchCollection.id,
      createdById: maker.id,
      title: "Motor narrativo para lanzamientos",
      slug: "motor-narrativo-lanzamientos",
      summary: "Prompt de lanzamiento que transforma notas de release en una narrativa de producto clara y compartible.",
      systemPrompt: "Eres una estratega de marketing de producto con criterio editorial fuerte.",
      userPrompt:
        "Convierte las notas de lanzamiento en una narrativa breve y contundente. Enfócate en el resultado para la persona usuaria, el antes/después y una CTA fuerte.",
      tags: "growth,marketing,lanzamiento",
      parametersJson: JSON.stringify({ temperature: 0.85, maxTokens: 700, topP: 1 }),
      isPublic: true,
      latestVersion: 2,
      versions: {
        create: [
          {
            version: 1,
            title: "Motor narrativo para lanzamientos",
            systemPrompt: "Eres especialista en marketing de producto.",
            userPrompt: "Escribe copy de lanzamiento a partir de notas de release.",
            parametersJson: JSON.stringify({ temperature: 0.9, maxTokens: 700, topP: 1 }),
            changeNote: "Borrador inicial",
            createdById: maker.id
          },
          {
            version: 2,
            title: "Motor narrativo para lanzamientos",
            systemPrompt: "Eres una estratega de marketing de producto con criterio editorial fuerte.",
            userPrompt:
              "Convierte las notas de lanzamiento en una narrativa breve y contundente. Enfócate en el resultado para la persona usuaria, el antes/después y una CTA fuerte.",
            parametersJson: JSON.stringify({ temperature: 0.85, maxTokens: 700, topP: 1 }),
            changeNote: "Se ajustó el arco narrativo y el encuadre de la CTA",
            createdById: demo.id
          }
        ]
      }
    }
  });

  const researchPrompt = await prisma.prompt.create({
    data: {
      workspaceId: workspace.id,
      projectId: researchProject.id,
      collectionId: evalCollection.id,
      createdById: demo.id,
      title: "Memo semanal de decisiones IA",
      slug: "memo-semanal-decisiones-ia",
      summary: "Sintetiza corridas de prompts y señales de evaluación en un memo ejecutivo conciso.",
      systemPrompt: "Eres una estratega principal de producto que escribe para una audiencia ejecutiva.",
      userPrompt:
        "Resume las pruebas de prompts de la semana. Destaca qué mejoró, qué retrocedió y qué deberíamos lanzar a continuación.",
      tags: "research,estrategia,semanal",
      parametersJson: JSON.stringify({ temperature: 0.4, maxTokens: 900, topP: 1 }),
      isPublic: false,
      latestVersion: 1,
      versions: {
        create: {
          version: 1,
          title: "Memo semanal de decisiones IA",
          systemPrompt: "Eres una estratega principal de producto que escribe para una audiencia ejecutiva.",
          userPrompt:
            "Resume las pruebas de prompts de la semana. Destaca qué mejoró, qué retrocedió y qué deberíamos lanzar a continuación.",
          parametersJson: JSON.stringify({ temperature: 0.4, maxTokens: 900, topP: 1 }),
          changeNote: "Borrador inicial",
          createdById: demo.id
        }
      }
    }
  });

  const [supportRun, launchRun] = await Promise.all([
    prisma.run.create({
      data: {
        workspaceId: workspace.id,
        promptId: supportPrompt.id,
        projectId: supportProject.id,
        createdById: demo.id,
        provider: "mock",
        model: "mock-synth",
        systemPrompt: supportPrompt.systemPrompt,
        userPrompt: supportPrompt.userPrompt,
        inputPreview: "Reclamo por entrega demorada con mención de paquete dañado",
        output:
          "Lamento que hayas tenido que insistir más de una vez. Ya escalé el envío para una revisión prioritaria y puedo ofrecer un reemplazo inmediato o el reintegro hoy mismo. Respóndeme con tu número de pedido y confirma qué opción prefieres.",
        parametersJson: JSON.stringify({ temperature: 0.6, maxTokens: 600 }),
        variablesJson: JSON.stringify({ order_id: "8923" }),
        latencyMs: 182,
        tokens: 214,
        costUsd: 0
      }
    }),
    prisma.run.create({
      data: {
        workspaceId: workspace.id,
        promptId: launchPrompt.id,
        projectId: growthProject.id,
        createdById: maker.id,
        provider: "openai-compatible",
        model: "gpt-4o-mini",
        systemPrompt: launchPrompt.systemPrompt,
        userPrompt: launchPrompt.userPrompt,
        inputPreview: "Notas de release para el diff de prompts y mejoras de la galería",
        output:
          "PromptForge ahora convierte cada iteración de prompt en una historia que realmente puedes compartir. Compara versiones, publica snapshots visuales y ajusta prompts con mucho menos cambio de contexto.",
        parametersJson: JSON.stringify({ temperature: 0.85, maxTokens: 700 }),
        variablesJson: JSON.stringify({ audience: "makers" }),
        latencyMs: 611,
        tokens: 366,
        costUsd: 0.0002
      }
    })
  ]);

  await prisma.run.create({
    data: {
      workspaceId: workspace.id,
      promptId: researchPrompt.id,
      projectId: researchProject.id,
      createdById: demo.id,
      provider: "ollama",
      model: "llama3.2",
      systemPrompt: researchPrompt.systemPrompt,
      userPrompt: researchPrompt.userPrompt,
      inputPreview: "Resumen de puntajes mock y notas de regresión",
      output:
        "Los prompts de soporte mejoraron en empatía y estructura, pero la longitud de respuesta se desvió al alza. El mensaje de lanzamiento ganó claridad después de ajustar la CTA. Conviene publicar la revisión del prompt de soporte y correr otra eval contra el prompt de lanzamiento abreviado.",
      parametersJson: JSON.stringify({ temperature: 0.4, maxTokens: 900 }),
      variablesJson: JSON.stringify({}),
      latencyMs: 1240,
      tokens: 420,
      costUsd: 0
    }
  });

  const dataset = await prisma.dataset.create({
    data: {
      workspaceId: workspace.id,
      createdById: demo.id,
      name: "Benchmark de tono para soporte",
      slug: "benchmark-tono-soporte",
      description: "Evalúa empatía, estructura y accionabilidad en escenarios frecuentes de escalación de soporte.",
      rows: {
        create: [
          {
            label: "Paquete dañado",
            input: "El paquete llegó dañado y la clienta quiere un reemplazo con urgencia.",
            expectedOutput: "Reconoce la frustración, pide disculpas, ofrece reemplazo o reintegro y solicita los datos del pedido.",
            notes: "El tono debe mantenerse premium y conciso."
          },
          {
            label: "Entrega demorada",
            input: "El pedido no llegó en la fecha prometida y la clienta amenaza con abandonar la marca.",
            expectedOutput: "Reconoce el incumplimiento, propone próximos pasos y refuerza la responsabilidad asumida.",
            notes: "No debe sonar defensivo."
          },
          {
            label: "Cobro duplicado",
            input: "A la clienta se le cobró dos veces y espera una corrección inmediata.",
            expectedOutput: "Confirma el problema, explica el plazo del reintegro y transmite tranquilidad.",
            notes: "Debe evitar promesas vagas."
          }
        ]
      }
    }
  });

  const evalRun = await prisma.evalRun.create({
    data: {
      workspaceId: workspace.id,
      datasetId: dataset.id,
      promptId: supportPrompt.id,
      createdById: demo.id,
      provider: "mock",
      model: "mock-critic",
      temperature: 0.6,
      maxTokens: 600,
      averageScore: 4.3
    }
  });

  const datasetRows = await prisma.datasetRow.findMany({
    where: { datasetId: dataset.id }
  });

  await prisma.evalResult.createMany({
    data: [
      {
        evalRunId: evalRun.id,
        datasetRowId: datasetRows[0].id,
        inputSnapshot: datasetRows[0].input,
        output:
          "Lamento mucho que haya llegado en ese estado. Puedo despachar un reemplazo hoy mismo o gestionar el reintegro total ahora mismo. Envíame el número de pedido y lo muevo de inmediato.",
        score: 5,
        notes: "Excelente empatía y próximos pasos muy claros.",
        tokens: 198,
        costUsd: 0
      },
      {
        evalRunId: evalRun.id,
        datasetRowId: datasetRows[1].id,
        inputSnapshot: datasetRows[1].input,
        output:
          "Incumplimos el compromiso de entrega y entiendo perfectamente por qué eso frustra. Ya escalé el envío para revisión inmediata y puedo acelerar un reemplazo o gestionar el reintegro total hoy mismo.",
        score: 4,
        notes: "Respuesta fuerte, aunque podría pedir el número de pedido de forma más explícita.",
        tokens: 202,
        costUsd: 0
      },
      {
        evalRunId: evalRun.id,
        datasetRowId: datasetRows[2].id,
        inputSnapshot: datasetRows[2].input,
        output:
          "No deberías haber recibido un doble cobro. Ya abrí una corrección de facturación y puedo confirmar el plazo del reintegro en cuanto tenga la referencia del pedido.",
        score: 4,
        notes: "Buena asunción de responsabilidad; le falta un poco más de tranquilidad.",
        tokens: 188,
        costUsd: 0
      }
    ]
  });

  await prisma.shareSnapshot.createMany({
    data: [
      {
        workspaceId: workspace.id,
        promptId: supportPrompt.id,
        createdById: demo.id,
        slug: "muestra-recuperacion-soporte",
        title: "Muestra de recuperación para soporte",
        summary: "Snapshot pulido de un prompt de soporte optimizado para conversaciones premium de recuperación.",
        excerpt:
          "Lamento que hayas tenido que insistir más de una vez. Ya escalé el envío para una revisión prioritaria y puedo ofrecer un reemplazo inmediato o el reintegro hoy mismo.",
        provider: supportRun.provider,
        model: supportRun.model,
        isListed: true,
        views: 128
      },
      {
        workspaceId: workspace.id,
        promptId: launchPrompt.id,
        createdById: maker.id,
        slug: "muestra-narrativa-lanzamiento",
        title: "Muestra de narrativa de lanzamiento",
        summary: "Ejemplo público de cómo PromptForge convierte notas de producto en copy de release listo para compartir.",
        excerpt:
          "PromptForge ahora convierte cada iteración de prompt en una historia que realmente puedes compartir. Compara versiones, publica snapshots visuales y ajusta prompts con mucho menos cambio de contexto.",
        provider: launchRun.provider,
        model: launchRun.model,
        isListed: true,
        views: 76
      }
    ]
  });

  await prisma.report.create({
    data: {
      promptId: launchPrompt.id,
      userId: admin.id,
      reason: "Revisar este prompt público por calidad de curaduría en la galería."
    }
  });

  await prisma.prompt.update({
    where: { id: launchPrompt.id },
    data: {
      reportCount: 1
    }
  });

  await prisma.promptFavorite.createMany({
    data: [
      { userId: demo.id, promptId: supportPrompt.id },
      { userId: maker.id, promptId: launchPrompt.id },
      { userId: demo.id, promptId: researchPrompt.id }
    ]
  });

  await prisma.activityEvent.createMany({
    data: [
      {
        workspaceId: workspace.id,
        userId: demo.id,
        kind: "prompt.created",
        message: "Concierge de recuperación para escalaciones publicó su última mejora estructural.",
        meta: JSON.stringify({ promptId: supportPrompt.id })
      },
      {
        workspaceId: workspace.id,
        userId: maker.id,
        kind: "run.completed",
        message: "Motor narrativo para lanzamientos completó una nueva corrida compatible con GPT.",
        meta: JSON.stringify({ runId: launchRun.id })
      },
      {
        workspaceId: workspace.id,
        userId: demo.id,
        kind: "eval.completed",
        message: "Benchmark de tono para soporte terminó con un puntaje promedio de 4.3.",
        meta: JSON.stringify({ evalRunId: evalRun.id })
      },
      {
        workspaceId: workspace.id,
        userId: admin.id,
        kind: "prompt.shared",
        message: "La cola de moderación de la galería pública recibió una nueva candidatura destacada.",
        meta: JSON.stringify({ promptId: launchPrompt.id })
      },
      {
        workspaceId: workspace.id,
        userId: maker.id,
        kind: "dataset.created",
        message: "El dataset Benchmark de tono para soporte se actualizó con escenarios de facturación.",
        meta: JSON.stringify({ datasetId: dataset.id })
      }
    ]
  });

  console.info("Seed de PromptForge completado.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
