"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { getCatalogStats } from "@aetheria/simulation-core";
import { FORMULA_LIBRARY } from "@aetheria/formula-engine";
import { AcademyButton, AcademyCard, ParchmentPanel } from "@aetheria/ui";

export default function AdminPage() {
  const stats = getCatalogStats();
  const [auditLogs, setAuditLogs] = useState<Array<{ id: string; actorName: string; action: string; targetRef: string; details: string; createdAt: string }>>([]);
  const [usersCount, setUsersCount] = useState(0);
  const [classroomsCount, setClassroomsCount] = useState(0);

  useEffect(() => {
    fetch("/api/admin/content")
      .then((r) => r.json())
      .then((d) => {
        setAuditLogs(d.auditLogs ?? []);
        setUsersCount(d.usersCount ?? 0);
        setClassroomsCount(d.classroomsCount ?? 0);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#243447]">Quản Trị Hệ Thống Aetheria Academy</h1>
          <p className="text-[#5A4636] mt-1">Theo dõi danh mục nội dung trung thực, quản lý kiểm duyệt khoa học và nhật ký kiểm toán.</p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/content"><AcademyButton variant="primary">Quản lý Nội dung</AcademyButton></Link>
          <Link href="/admin/simulations"><AcademyButton variant="secondary">Quản lý Mô phỏng</AcademyButton></Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Tổng mô phỏng (Đã kiểm chứng / Tương tác)</div><div className="font-mono text-2xl font-bold text-[#243447] mt-1">{stats.total} ({stats.verified}/{stats.implemented})</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Công thức tương tác</div><div className="font-mono text-2xl font-bold text-[#426B57] mt-1">{FORMULA_LIBRARY.length}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Tài khoản hoạt động</div><div className="font-mono text-2xl font-bold text-[#243447] mt-1">{usersCount}</div></AcademyCard>
        <AcademyCard className="p-5"><div className="text-xs text-[#74513C]">Lớp học đang mở</div><div className="font-mono text-2xl font-bold text-[#8C3B47] mt-1">{classroomsCount}</div></AcademyCard>
      </div>

      <ParchmentPanel title="Nhật ký Kiểm toán Hệ thống (Audit Logs)">
        <div className="space-y-2 text-sm">
          {auditLogs.map((log) => (
            <div key={log.id} className="rounded-xl bg-[#FFFDF7] border border-[#C99A43]/40 p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#243447] text-[#FFF8E7] mr-2">{log.action}</span>
                <strong>{log.actorName}</strong>: {log.details}
              </div>
              <span className="text-xs font-mono text-[#74513C]">{new Date(log.createdAt).toLocaleString("vi-VN")}</span>
            </div>
          ))}
        </div>
      </ParchmentPanel>
    </div>
  );
}
