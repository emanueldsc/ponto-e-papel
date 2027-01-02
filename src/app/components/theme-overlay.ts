import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {SeasonalThemeKey} from '../data/catalog';

@Component({
  selector: 'app-theme-overlay',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    'class': 'absolute top-0 left-1/2 -translate-x-1/2 md:left-auto md:right-[8%] md:translate-x-0 pointer-events-none',
  },
  template: `
    <svg viewBox="0 0 224 80" class="w-48 md:w-72" fill="none"
         stroke="#fff6dc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 -2Q112 38 218 -2" stroke-dasharray="3 4"/>
      <path d="M45 10v17m134-17v17M112 18v10"/>
      <g fill="#ffe19e" stroke="none">
        <path d="M45 25q2 12 11 14-9 2-11 14-2-12-11-14 9-2 11-14
                 M179 25q2 12 11 14-9 2-11 14-2-12-11-14 9-2 11-14"/>
        <circle cx="21" cy="23" r="2"/><circle cx="203" cy="23" r="2"/>
        <circle cx="73" cy="53" r="2"/><circle cx="151" cy="53" r="2"/>
      </g>
      <g class="ornament">
        @switch (theme()) {
          @case ('natal') {
            @for (angle of [0, 60, 120]; track angle) {
              <path [attr.transform]="'rotate(' + angle + ' 112 50)'"
                    d="M112 28v44m-7-38 7 6 7-6m-14 32 7-6 7 6"/>
            }
          }
          @case ('pascoa') {
            <path fill="#8358af" d="M112 28c-14 0-29 42 0 42s14-42 0-42Z"/>
            <path d="m97 51 7-5 8 6 8-6 7 5M98 60q14 6 28 0"/>
            <circle cx="112" cy="39" r="2" fill="#fff6dc"/>
          }
          @case ('carnaval') {
            <path fill="#d86264" d="M112 47q-11-12-29-11 4 32 29 22 25 10 29-22-18-1-29 11Z"/>
            <path fill="#642f54" d="M92 44q11 0 14 9-11 0-14-9Zm40 0q-11 0-14 9 11 0 14-9Z"/>
            <path d="m85 26 4 4m50-4-4 4m-35 35-5 4m29-4 5 4"/>
          }
          @case ('maes') {
            @for (angle of [0, 72, 144, 216, 288]; track angle) {
              <path [attr.transform]="'rotate(' + angle + ' 112 50)'"
                    fill="#cd667f" d="M112 50C82 22 142 22 112 50Z"/>
            }
            <circle cx="112" cy="50" r="6" fill="#ffcd7d"/>
          }
          @case ('criancas') {
            <path fill="#448bc8" d="M112 64c-17-8-21-36 0-36s17 28 0 36Z"/>
            <path d="M103 43q1-6 6-8m3 29-3 4h6l-3-4m0 4q-5 5 1 9"/>
          }
          @case ('aulas') {
            <g transform="rotate(36 112 50)">
              <path fill="#f8b953" d="M105 32h14v30l-7 11-7-11Z"/>
              <path d="M105 39h14m-14 23h14m-7-23v23"/>
              <path fill="#ea8678" d="M105 32v-5h14v5Z"/>
            </g>
          }
        }
      </g>
    </svg>
  `,
  styles: `
    svg { filter: drop-shadow(0 1px 3px #341c12aa); }
    @media (prefers-reduced-motion: no-preference) {
      .ornament {
        transform-origin: 112px 18px;
        animation: sway 2s ease-in-out 2;
      }
      @keyframes sway {
        25% { transform: rotate(9deg); }
        75% { transform: rotate(-9deg); }
      }
    }
  `,
})
export class ThemeOverlay {
  readonly theme = input.required<SeasonalThemeKey>();
}
