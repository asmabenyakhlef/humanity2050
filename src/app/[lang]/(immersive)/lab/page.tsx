import { redirect } from "next/navigation";

export default async function LabPage({ params }: PageProps<"/[lang]/lab">) {
  const { lang } = await params;
  redirect(`/${lang}`);
}
