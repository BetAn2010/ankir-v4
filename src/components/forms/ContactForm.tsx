"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/ui/Button/Button";

const schema = z.object({
  name: z.string().min(2, "Введіть ім'я"),
  phone: z.string().min(8, "Введіть номер телефону"),
  message: z.string().min(10, "Опишіть ваше питання"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    console.log(data);

    alert("Заявку успішно відправлено!");

    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <div>
        <input
          {...register("name")}
          placeholder="Ваше ім'я"
          className="w-full rounded-xl border border-slate-300 px-5 py-4"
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
          placeholder="Телефон"
          className="w-full rounded-xl border border-slate-300 px-5 py-4"
        />

        {errors.phone && (
          <p className="mt-2 text-sm text-red-600">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div>
        <textarea
          rows={5}
          {...register("message")}
          placeholder="Ваше повідомлення"
          className="w-full rounded-xl border border-slate-300 px-5 py-4"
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
      >
        {isSubmitting
          ? "Відправлення..."
          : "Надіслати заявку"}
      </Button>
    </form>
  );
}