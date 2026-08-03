import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/contactSchema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        {
          success: false,
          errors: result.error.flatten(),
        },
        {
          status: 400,
        }
      );
    }

    console.log("Нова заявка:");

    console.log(result.data);

    return NextResponse.json({
      success: true,
      message: "Заявку успішно отримано.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Помилка сервера.",
      },
      {
        status: 500,
      }
    );
  }
}