import { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink } from 'lucide-react';
import dipsPptx from '../../assets/campañas/DIPS.pptx?url';
import rioPanPptx from '../../assets/campañas/RIO PAN.pptx?url';
import './Campanas.css';

const presentations = [
  { name: 'DIPS', folder: 'DIPS', pdf: '/campanas/DIPS.pdf', pptx: dipsPptx, slides: 5 },
  { name: 'RIO PAN', folder: 'RIO PAN', pdf: '/campanas/RIO%20PAN.pdf', pptx: rioPanPptx, slides: 4 },
] as const;

function slideUrl(folder: string, number: number) {
  return `/campanas/${encodeURIComponent(folder)}/slide-${number}.png`;
}

export default function Campanas() {
  const [selected, setSelected] = useState(0);
  const [slide, setSlide] = useState(1);
  const presentation = presentations[selected];

  const selectPresentation = (index: number) => {
    setSelected(index);
    setSlide(1);
  };

  return (
    <div className="campaigns-viewer flex h-full min-h-0 flex-col bg-[#f2f3f5] text-[#202632]">
      <div className="campaigns-heading flex items-center justify-between border-b border-[#dfe3e9] bg-white px-4 py-3">
        <div>
          <h2 className="text-base font-bold leading-tight">Campañas</h2>
          <p className="campaigns-subtitle text-xs text-[#667085]">Presentaciones de proyectos</p>
        </div>
        <span className="campaigns-count rounded-full bg-[#edf3ff] px-2.5 py-1 text-xs font-medium text-[#315ca8]">
          2 archivos
        </span>
      </div>

      <div className="campaigns-files grid grid-cols-2 gap-2 border-b border-[#dfe3e9] bg-white px-3 py-2 sm:flex">
        {presentations.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => selectPresentation(index)}
            aria-pressed={selected === index}
            className={`campaigns-file flex min-w-0 flex-col gap-1.5 rounded-lg border p-1.5 text-left transition-colors sm:w-[205px] sm:flex-row sm:items-center sm:gap-2 ${
              selected === index
                ? 'border-[#6c9be3] bg-[#eaf2ff] shadow-[0_0_0_1px_#6c9be3]'
                : 'border-[#e3e7ee] bg-[#fafbfc] hover:border-[#b5c9e8] hover:bg-[#f2f6fd]'
            }`}
          >
            <span className="campaigns-cover relative block aspect-video w-full shrink-0 overflow-hidden rounded bg-[#e8ebef] sm:h-12 sm:w-[85px]">
              <img src={slideUrl(item.folder, 1)} alt="" className="h-full w-full object-cover" />
              <span className="absolute bottom-0 right-0 rounded-tl bg-[#26364a]/85 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-white">PPT</span>
            </span>
            <span className="flex min-w-0 flex-col px-0.5 sm:px-0">
              <span className="truncate text-sm font-semibold leading-tight">{item.name}</span>
              <span className="campaigns-file-meta text-[11px] text-[#667085]">{item.slides} diapositivas</span>
            </span>
          </button>
        ))}
      </div>

      <div className="campaigns-body flex min-h-0 flex-1 flex-col gap-2 p-3">
        <div className="campaigns-toolbar flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-baseline gap-2">
            <h3 className="text-sm font-semibold">{presentation.name}</h3>
            <span className="text-xs text-[#667085]">{slide} de {presentation.slides}</span>
          </div>
          <div className="campaigns-actions flex flex-wrap gap-2">
            <a
              href={presentation.pdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-8 items-center gap-1 rounded-md px-2 py-1 text-xs text-[#315ca8] hover:bg-[#e7eefb]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Abrir PDF
            </a>
            <a
              href={presentation.pptx}
              download={`${presentation.name}.pptx`}
              className="inline-flex min-h-8 items-center gap-1 rounded-md border border-[#c5d2e6] bg-white px-2.5 py-1 text-xs font-medium text-[#315ca8] hover:bg-[#eaf2ff]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Descargar PPT
            </a>
          </div>
        </div>

        <div
          className="campaigns-stage relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-[#202632] shadow-sm"
          role="region"
          tabIndex={0}
          aria-label={`Diapositiva ${slide} de ${presentation.slides} de ${presentation.name}`}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') setSlide((current) => Math.max(1, current - 1));
            if (event.key === 'ArrowRight') setSlide((current) => Math.min(presentation.slides, current + 1));
          }}
        >
          <img
            key={`${presentation.folder}-${slide}`}
            src={slideUrl(presentation.folder, slide)}
            alt={`${presentation.name}, diapositiva ${slide} de ${presentation.slides}`}
            className="block max-h-full max-w-full object-contain"
          />
          <button
            type="button"
            onClick={() => setSlide((current) => Math.max(1, current - 1))}
            disabled={slide === 1}
            aria-label="Diapositiva anterior"
            className="campaigns-arrow absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#202632]/85 text-white shadow hover:bg-[#202632] disabled:invisible"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setSlide((current) => Math.min(presentation.slides, current + 1))}
            disabled={slide === presentation.slides}
            aria-label="Diapositiva siguiente"
            className="campaigns-arrow absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#202632]/85 text-white shadow hover:bg-[#202632] disabled:invisible"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="campaigns-thumbnails flex gap-2 overflow-x-auto pb-1" aria-label="Ir a una diapositiva">
          {Array.from({ length: presentation.slides }, (_, index) => {
            const number = index + 1;
            return (
              <button
                key={`${presentation.folder}-${number}`}
                type="button"
                onClick={() => setSlide(number)}
                aria-label={`Ver diapositiva ${number}`}
                aria-current={slide === number ? 'true' : undefined}
                className={`shrink-0 overflow-hidden rounded border-2 transition-colors ${
                  slide === number ? 'border-[#316ac5]' : 'border-transparent hover:border-[#b8c9e3]'
                }`}
              >
                <img
                  src={slideUrl(presentation.folder, number)}
                  alt=""
                  className="block h-10 w-[72px] object-cover"
                />
              </button>
            );
          })}
        </div>
        <p className="campaigns-note text-[11px] leading-tight text-[#667085]">
          Los videos incrustados se reproducen en el PowerPoint descargado.
        </p>
      </div>
    </div>
  );
}
