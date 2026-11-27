import { experimental_getRealtimeToolDefinitions } from "ai";

import { google } from "@/lib/ai/google";
import { buildInstructions } from "@/lib/ai/instructions";
import { tools } from "@/lib/ai/tools";
import { VOICE_MODEL, voiceSessionConfig } from "@/lib/ai/voice";
import { listBarbers, listServices } from "@/lib/booking/store";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const limited = await rateLimit(request, "call");
    if (limited) return limited;

    const toolDefinitions = await experimental_getRealtimeToolDefinitions({
      tools,
    });

    const [services, barbers, instructions] = await Promise.all([
      listServices(),
      listBarbers(),
      buildInstructions("voice"),
    ]);

    const vocabulary = [
      "Voia",
      ...services.map((service) => service.name),
      ...barbers.map((barber) => barber.name),
    ];

    const token = await google.experimental_realtime.getToken({
      model: VOICE_MODEL,
      sessionConfig: {
        ...voiceSessionConfig,
        instructions,
        tools: toolDefinitions,
        providerOptions: {
          ...voiceSessionConfig.providerOptions,
          inputAudioTranscription: {
            ...voiceSessionConfig.providerOptions.inputAudioTranscription,
            customVocabulary: vocabulary,
          },
        },
      },
    });

    return Response.json({ ...token, tools: toolDefinitions });
  } catch (error) {
    console.error("Realtime setup error:", error);

    return Response.json(
      { error: "Could not start the call" },
      { status: 500 },
    );
  }
}
