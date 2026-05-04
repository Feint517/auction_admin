"use client";

import { useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import { FrostedCard } from "@/components/common/frosted-card";
import { Button } from "@/components/ui/button";
import {
  StatusPill,
  bannerStatusTone,
} from "@/components/common/status-pill";
import { BANNER_STATUS_LABELS } from "@/lib/constants";
import { formatDateFR } from "@/lib/formatters/date";
import type { Banner } from "@/types";

export function BannerOrderBoard({ initial }: { initial: Banner[] }) {
  const [items, setItems] = useState<Banner[]>(initial);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
  );

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setItems((prev) => {
      const oldIndex = prev.findIndex((b) => b.id === active.id);
      const newIndex = prev.findIndex((b) => b.id === over.id);
      if (oldIndex === -1 || newIndex === -1) return prev;
      return arrayMove(prev, oldIndex, newIndex);
    });
    setDirty(true);
  }

  async function save() {
    setSaving(true);
    // Mock — pretend we wrote to the backend
    await new Promise((r) => setTimeout(r, 600));
    setSaving(false);
    setDirty(false);
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="space-y-3 lg:col-span-3">
        <p className="text-on-surface-variant text-xs">
          Glissez-déposez pour réorganiser les bannières actives. La position
          1 apparaît en premier dans le carrousel.
        </p>
        <FrostedCard className="p-2">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={onDragEnd}
          >
            <SortableContext
              items={items.map((b) => b.id)}
              strategy={verticalListSortingStrategy}
            >
              <ul className="divide-outline-variant/60 divide-y">
                {items.map((b, i) => (
                  <SortableRow key={b.id} banner={b} position={i + 1} />
                ))}
              </ul>
            </SortableContext>
          </DndContext>
        </FrostedCard>

        <div className="flex items-center justify-end gap-2">
          <span className="text-on-surface-variant text-xs">
            {dirty ? "Modifications non enregistrées" : "À jour"}
          </span>
          <Button
            size="sm"
            disabled={!dirty || saving}
            onClick={save}
          >
            {saving ? "Enregistrement…" : "Enregistrer l'ordre"}
          </Button>
        </div>
      </div>

      {/* Mini live preview list */}
      <div className="lg:col-span-2">
        <p className="text-on-surface-variant mb-2 text-[11px] tracking-wide uppercase">
          Aperçu du carrousel
        </p>
        <FrostedCard className="space-y-2 p-3">
          {items.map((b, i) => (
            <div key={b.id} className="flex items-center gap-2">
              <span className="text-on-surface-variant tabular-nums w-5 text-xs">
                {i + 1}
              </span>
              <div
                className="bg-surface-container-low h-10 flex-1 rounded-2xl border border-outline-variant"
                style={{
                  backgroundImage: `url(${b.imageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
            </div>
          ))}
        </FrostedCard>
      </div>
    </div>
  );
}

function SortableRow({ banner, position }: { banner: Banner; position: number }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: banner.id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="hover:bg-surface-container-low/60 flex items-center gap-3 px-2 py-2"
    >
      <button
        type="button"
        aria-label="Glisser pour réorganiser"
        className="text-on-surface-variant hover:text-on-surface cursor-grab touch-none"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="size-4" />
      </button>

      <span className="text-on-surface-variant tabular-nums w-5 shrink-0 text-xs">
        {position}
      </span>

      <div
        className="bg-surface-container-low size-10 shrink-0 rounded-2xl border border-outline-variant"
        style={{
          backgroundImage: `url(${banner.imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{banner.internalTitle}</p>
        <p className="text-on-surface-variant truncate text-[11px]">
          {formatDateFR(banner.startsAt)} → {formatDateFR(banner.endsAt)}
        </p>
      </div>

      <StatusPill tone={bannerStatusTone(banner.status)}>
        {BANNER_STATUS_LABELS[banner.status]}
      </StatusPill>
    </li>
  );
}
