export default function ReportDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <main>
      <h1>Report Details: {params.id}</h1>
    </main>
  );
}
