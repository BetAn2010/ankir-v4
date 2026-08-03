"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  contactSchema,
  type ContactSchema,
} from "@/lib/contactSchema";

import Button from "@/components/ui/Button/Button";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
  });

  async function onSubmit(data: ContactSchema) {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      alert("Дякуємо! Заявку успішно відправлено.");

      reset();
    } catch {
      alert("Не вдалося відправити заявку.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
    >
      <div>
        <input
          {...register("name")}
          type="text"
          placeholder="Ваше ім'я"
          className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-sky-500"
        />

        {errors.name && (
          <p className="mt-2 text-sm text-red-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <input
          {...register("phone")}
          type="tel"
          placeholder="Телефон"
          className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-sky-500"
        />

        {errors.phone && (
          <p className="mt-2 text-sm text-red-600">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-sky-500"
        />

        {errors.email && (
          <p className="mt-2 text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Ваше повідомлення"
          className="w-full rounded-xl border border-slate-300 px-5 py-4 outline-none transition focus:border-sky-500"
        />

        {errors.message && (
          <p className="mt-2 text-sm text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full"
      >
        {isSubmitting
          ? "Надсилання..."
          : "Надіслати заявку"}
      </Button>
    </form>
  );
}