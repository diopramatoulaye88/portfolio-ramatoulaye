const recipient = 'diopramatoulaye88@gmail.com';

export const createContactMailto = ({ name, email, message }) => {
  const subject = 'Prise de contact – Portfolio de Ramatoulaye Diop';
  const body = `Nom : ${name.trim()}\nEmail : ${email.trim()}\n\nMessage :\n${message.trim()}`;

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
