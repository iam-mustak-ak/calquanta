export function exportToCSV<T>(
    filename: string,
    headers: string[],
    data: T[],
    mapper: (item: T) => (string | number)[],
) {
    const csvContent = [
        headers.join(","),
        ...data.map((item) => mapper(item).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

export async function exportToPDF<T>(
    filename: string,
    title: string,
    headers: string[],
    data: T[],
    mapper: (item: T) => (string | number)[],
    summary?: { label: string; value: string }[],
) {
    const [{ default: jsPDF }, { default: autoTable }] = await Promise.all([
        import("jspdf"),
        import("jspdf-autotable"),
    ]);
    const doc = new jsPDF();

    // Title
    doc.setFontSize(18);
    doc.text(title, 14, 22);

    // Summary if provided
    let startY = 30;
    if (summary) {
        doc.setFontSize(12);
        summary.forEach((item, index) => {
            doc.text(`${item.label}: ${item.value}`, 14, startY + index * 7);
        });
        startY += summary.length * 7 + 10;
    }

    const tableData = data.map(mapper);

    autoTable(doc, {
        head: [headers],
        body: tableData,
        startY: startY,
    });

    doc.save(filename);
}
