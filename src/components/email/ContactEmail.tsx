type Props = {
  name: string;
  phone: string;
  email: string;
  message: string;
};

export default function ContactEmail({
  name,
  phone,
  email,
  message,
}: Props) {
  return `
Нова заявка із сайту АнКіР

Ім'я:
${name}

Телефон:
${phone}

Email:
${email}

Повідомлення:
${message}
`;
}