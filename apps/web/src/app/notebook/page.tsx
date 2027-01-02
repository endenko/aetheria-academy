"use client";
import React, { useEffect, useMemo, useState } from "react";
import { SUBJECT_THEMES } from "@aetheria/design-system";
import type { SubjectId } from "@aetheria/shared-types";
import { AcademyButton, AcademyCard, MathFormula, ParchmentPanel } from "@aetheria/ui";
import { BookOpen, Download, FileText, PenTool, Plus, Printer, Trash2 } from "lucide-react";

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

const FORMULA_SNIPPETS: Array<{ label: string; latex: string }> = [
  { label: "Newton II", latex: "F_{\\text{net}} = m \\cdot a" },
  { label: "Con lắc đơn", latex: "T = 2\\pi\\sqrt{\\frac{l}{g}}" },
  { label: "Định luật Ohm", latex: "I = \\frac{U}{R}" },
  { label: "Thang pH", latex: "\\text{pH} = -\\log_{10}[\\text{H}^+]" },
  { label: "Pythagoras", latex: "a^2 + b^2 = c^2" },
  { label: "Động năng", latex: "E_k = \\frac{1}{2}mv^2" },
  { label: "Khí lý tưởng", latex: "P \\cdot V = n \\cdot R \\cdot T" },
];

const SUBJECT_ACCENT: Record<string, string> = {
  physics: SUBJECT_THEMES.physics.accentHex,
  chemistry: SUBJECT_THEMES.chemistry.accentHex,
  mathematics: SUBJECT_THEMES.mathematics.accentHex,
  biology: SUBJECT_THEMES.biology.accentHex,
  astronomy: SUBJECT_THEMES.astronomy.accentHex,
};

export default function NotebookPage() {
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [search, setSearch] = useState("");
  const [folderFilter, setFolderFilter] = useState("all");
  const [handwritingMode, setHandwritingMode] = useState(false);

  const [title, setTitle] = useState("");
  const [folder, setFolder] = useState("Vật lý 10");
  const [subject, setSubject] = useState<SubjectId>("physics");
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
        subject,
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
      ["TieuDe", "ThuMuc", "MonHoc", "NoiDung", "CongThuc", "The"].join(","),
      ...notes.map((n) =>
        [n.title, n.folder, n.subject, n.content.replace(/,/g, ";"), n.formulas.join(" | "), n.tags.join(";")].map((x) => `"${x}"`).join(",")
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

  const exportMarkdown = () => {
    const md = [
      "---",
      "source: Aetheria Academy Notebook",
      `exported_notes: ${notes.length}`,
      "---",
      "",
      "# Sổ Tay Khoa Học — Aetheria Academy",
      "",
      ...notes.flatMap((n) => [
        `## ${n.title}`,
        `> Thư mục: **${n.folder}** · Thẻ: ${n.tags.map((t) => `#${t}`).join(" ")}`,
        "",
        n.content,
        "",
        ...(n.formulas.length ? n.formulas.map((f) => `$$\n${f}\n$$`) : []),
        "",
        "---",
        "",
      ]),
    ].join("\n");
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aetheria-notebook.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const folders = useMemo(() => Array.from(new Set(notes.map((n) => n.folder))), [notes]);
  const visible = notes.filter((n) => {
    if (folderFilter !== "all" && n.folder !== folderFilter) return false;
    if (search.trim() && !`${n.title} ${n.content} ${n.folder} ${n.tags.join(" ")}`.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="rounded-3xl observatory-night text-[#FFF8E7] border-2 border-[#C99A43] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F6CD91] mb-1">
            <BookOpen className="w-4 h-4" /> Nhật ký Thực nghiệm Cổ điển · {notes.length} trang ghi chép
          </div>
          <h1 className="font-serif text-3xl font-bold">Sổ Tay Khoa Học Cá Nhân</h1>
          <p className="text-sm text-[#F4E4C1]/85 mt-1">
            Lưu giả thuyết, kết luận thí nghiệm, công thức KaTeX sống động và xuất bản Obsidian Markdown, CSV hoặc PDF.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <AcademyButton variant="secondary" onClick={() => setHandwritingMode((v) => !v)}>
            <PenTool className="w-4 h-4" /> {handwritingMode ? "Phông tiêu chuẩn" : "Chữ viết tay cổ điển"}
          </AcademyButton>
          <AcademyButton variant="secondary" onClick={exportMarkdown}><FileText className="w-4 h-4" /> Xuất Obsidian .md</AcademyButton>
          <AcademyButton variant="secondary" onClick={exportCsv}><Download className="w-4 h-4" /> Xuất CSV</AcademyButton>
          <AcademyButton variant="gold" onClick={() => window.print()}><Printer className="w-4 h-4" /> In PDF</AcademyButton>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ParchmentPanel title="Viết trang ghi chép mới" subtitle="Chèn nhanh công thức chuẩn SI và xem trước KaTeX tức thì." className="lg:col-span-5">
          <form onSubmit={createNote} className="space-y-3">
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tiêu đề ghi chú..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2.5 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <input value={folder} onChange={(e) => setFolder(e.target.value)} placeholder="Thư mục (vd: Vật lý 10)" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm" />
              <select value={subject} onChange={(e) => setSubject(e.target.value as SubjectId)} aria-label="Chọn môn học ghi chú" className="rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3 py-2 text-sm">
                <option value="physics">Vật lý</option>
                <option value="chemistry">Hóa học</option>
                <option value="mathematics">Toán học</option>
                <option value="biology">Sinh học</option>
                <option value="astronomy">Thiên văn học</option>
              </select>
            </div>
            <textarea
              required
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Ghi lại hiện tượng, giả thuyết và kết luận rút ra từ thí nghiệm..."
              style={{
                backgroundImage:
                  "linear-gradient(90deg, transparent 28px, rgba(140, 59, 71, 0.22) 28px, rgba(140, 59, 71, 0.22) 29.5px, transparent 29.5px), repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(201, 154, 67, 0.22) 27px, rgba(201, 154, 67, 0.22) 28px)",
                lineHeight: "28px",
              }}
              className={`notebook-ruled-paper w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] pl-10 pr-4 py-1.5 ${handwritingMode ? "font-handwritten text-lg" : "text-sm"}`}
            />

            {/* Quick Formula Insert Chips + Live KaTeX Preview */}
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#74513C]">Chèn nhanh công thức LaTeX:</div>
              <div className="flex flex-wrap gap-1.5">
                {FORMULA_SNIPPETS.map((sn) => (
                  <button
                    key={sn.label}
                    type="button"
                    onClick={() => setFormulaLatex(sn.latex)}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#FFFDF7] border border-[#C99A43]/60 text-[#243447] hover:bg-[#F4E4C1] cursor-pointer"
                  >
                    + {sn.label}
                  </button>
                ))}
              </div>
              <input value={formulaLatex} onChange={(e) => setFormulaLatex(e.target.value)} placeholder="Mã LaTeX..." className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 font-mono text-xs" />
              {formulaLatex.trim() && (
                <div className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/45 px-3 py-2 text-center">
                  <div className="text-[10px] font-mono text-[#74513C] mb-1">Xem trước KaTeX trực tiếp</div>
                  <MathFormula latex={formulaLatex} displayMode />
                </div>
              )}
            </div>

            <input value={tagsText} onChange={(e) => setTagsText(e.target.value)} placeholder="Thẻ phân loại (cách nhau dấu phẩy)" className="w-full rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-3.5 py-2 text-xs" />
            <AcademyButton type="submit" variant="primary" className="w-full">
              <Plus className="w-4 h-4" /> Lưu vào Sổ tay
            </AcademyButton>
          </form>
        </ParchmentPanel>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm kiếm trong sổ tay..." className="flex-1 min-w-[200px] rounded-xl border border-[#C99A43] bg-[#FFFDF7] px-4 py-2.5 text-sm" />
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFolderFilter("all")}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${folderFilter === "all" ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/50"}`}
              >
                Tất cả ({notes.length})
              </button>
              {folders.map((fl) => (
                <button
                  key={fl}
                  type="button"
                  onClick={() => setFolderFilter(fl)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${folderFilter === fl ? "bg-[#243447] text-[#F6CD91] border-[#C99A43]" : "bg-[#FFFDF7] text-[#243447] border-[#C99A43]/50"}`}
                >
                  {fl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {visible.map((note) => (
              <AcademyCard key={note.id} className="academy-interactive-card relative overflow-hidden pl-6 pr-5 py-5 space-y-3 bg-[#FFFDF7]">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-2.5 border-r border-[#243447]/15"
                  style={{ backgroundColor: SUBJECT_ACCENT[note.subject] ?? "#C99A43" }}
                />
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#F4E4C1] text-[#74513C] font-bold">{note.folder}</span>
                    <h2 className="font-serif text-xl font-bold text-[#243447] mt-1">{note.title}</h2>
                  </div>
                  <button type="button" onClick={() => deleteNote(note.id)} aria-label="Xóa ghi chú" className="p-2 rounded-lg text-[#8C3B47] hover:bg-[#F3B8B8]/30 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <div
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, transparent 24px, rgba(140, 59, 71, 0.22) 24px, rgba(140, 59, 71, 0.22) 25.5px, transparent 25.5px), repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(201, 154, 67, 0.2) 27px, rgba(201, 154, 67, 0.2) 28px)",
                  }}
                  className="notebook-ruled-paper rounded-xl border border-[#C99A43]/25 bg-[#FFFDF7]/90 pl-9 pr-4 py-1.5"
                >
                  <p style={{ lineHeight: "28px" }} className={`text-[#282622] whitespace-pre-line ${handwritingMode ? "font-handwritten text-xl" : "text-sm"}`}>
                    {note.content}
                  </p>
                </div>
                {note.formulas.length > 0 && (
                  <div className="rounded-xl bg-[#FFF8E7] border border-[#C99A43]/45 p-3 flex flex-wrap gap-4">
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
