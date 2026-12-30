"use client";
import React, { useEffect, useState } from "react";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { Plus, Trash2, Printer, Download } from "lucide-react";

interface NoteItem {
  id: string;
  title: string;
  folder: string;
  subject: string;
  content: string;
  formulas: string[];
  tags: string[];
  updatedAt: string;
}

export default function NotebookPage() {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [search, setSearch] = useState("");
  const [title, setTitle] = useState("");
  const [folder, setFolder] = useState("Vật lý 10");
  const [content, setContent] = useState("");
  const [formulaLatex, setFormulaLatex] = useState("F_{\\text{net}} = m \\cdot a");
  const [tagsText, setTagsText] = useState("thuc-nghiem, ghi-nho");

  const load = () => {
    fetch("/api/notebooks")
      .then((r) => r.json())
      .then((d) => setNotes(d.notes ?? []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const createNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const res = await fetch("/api/notebooks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        folder,
        subject: "physics",
        content,
        formulas: formulaLatex.trim() ? [formulaLatex.trim()] : [],
        tags: tagsText.split(",").map((t) => t.trim()).filter(Boolean),
      }),
    });
    if (res.ok) {
      setTitle("");
      setContent("");
      load();
    }
  };

  const deleteNote = async (id: string) => {
    await fetch(`/api/notebooks?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    load();
  };

  const exportCsv = () => {
    const rows = [
      ["TieuDe", "ThuMuc", "NoiDung", "CongThuc", "The"].join(","),
      ...notes.map((n) =>
        [n.title, n.folder, n.content.replace(/,/g, ";"), n.formulas.join(" | "), n.tags.join(";")].map((x) => `"${x}"`).join(",")
      ),
    ].join("\n");
    const blob = new Blob([rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aetheria-notebook.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const visible = notes.filter(
    (n) => !search.trim() || `${n.title} ${n.content} ${n.folder} ${n.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Sổ Tay Khoa Học Cá Nhân</h1>
          <p className="text-[#5A4636] mt-1">Lấy cảm hứng từ cuốn nhật ký thí nghiệm cổ điển — lưu công thức KaTeX, giả thuyết, kết luận và xuất bản in PDF/CSV.</p>
        </div>
        <div className="flex gap-2">
          <AcademyButton variant="secondary" onClick={exportCsv}><Download className="w-4 h-4" /> Xuất CSV</AcademyButton>
          <AcademyButton variant="gold" onClick={() => window.print()}><Printer className="w-4 h-4" /> In / Lưu PDF</AcademyButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Viết trang ghi chép mới" className="lg:col-span-5">
          <form onSubmit={createNote} className="space-y-3">
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề ghi chú..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <input value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="Thư mục (vd: Vật lý 10, Hóa học 9)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-sm" />
            <textarea required rows={4} value={content} onChange={(e) => setContent(e.target.value)} placeholder="Ghi lại hiện tượng, giả thuyết và kết luận rút ra từ thí nghiệm..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] p-3 text-sm" />
            <input value={formulaLatex} onChange={(e) => setFormulaLatex(e.target.value)} placeholder="Chèn công thức LaTeX (vd: s = v_0 t + \frac{1}{2}at^2)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 font-mono text-xs" />
            <input value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="Thẻ phân loại (cách nhau dấu phẩy)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-xs" />
            <AcademyButton type="submit" variant="primary" className="w-full">
              <Plus className="w-4 h-4" /> Lưu vào Sổ tay
            </AcademyButton>
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-4">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm kiếm trong sổ tay..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 text-sm" />
          <div className="space-y-4">
            {visible.map((note) => (
              <AcademyCard key={note.id} className="p-5 space-y-3 bg-[#FFFDF7]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F4E4C1] text-[#74513C] font-bold">{note.folder}</span>
                    <h2 className="font-serif text-xl font-bold text-[#243447] mt-1">{note.title}</h2>
                  </div>
                  <button type="button" onClick={() => deleteNote(note.id)} aria-label="Xóa ghi chú" className="p-2 rounded-lg text-[#8C3B47] hover:bg-[#F3B8B8]/30 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-[#282622] leading-relaxed whitespace-pre-line">{note.content}</p>
                {note.formulas.length > 0 && (
                  <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/40 p-3 flex flex-wrap gap-4">
                    {note.formulas.map((f, i) => <MathFormula key={i} latex={f} />)}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {note.tags.map((t) => (
                    <span key={t} className="text-xs font-mono text-[#426B57] bg-[#B8D8B2]/35 px-2 py-0.5 rounded-full">#{t}</span>
                  ))}
                </div>
              </AcademyCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
