// Keeps phone numbers, emails and codes in left-to-right order inside Arabic text
export default function Ltr({ children }) {
  return <bdi dir="ltr">{children}</bdi>;
}
