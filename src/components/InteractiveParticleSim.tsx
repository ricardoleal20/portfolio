import { useEffect, useRef } from 'react';
import { mountScene } from '../animation/controller';
import { asset } from './Shared';

export function InteractiveParticleSim({ dark }: { dark: boolean }) {
  const field = useRef<HTMLDivElement>(null);
  const controller = useRef<ReturnType<typeof mountScene>>(undefined);

  useEffect(() => {
    controller.current = mountScene(field.current!);
    return () => {
      controller.current?.destroy();
      controller.current = undefined;
    };
  }, []);

  useEffect(() => {
    controller.current?.setArt(dark, asset(dark ? 'assets/muse-dark.webp' : 'assets/muse.webp'));
  }, [dark]);

  return (
    <div className="experiment">
      <div className="field" ref={field}>
        <img
          className="gato"
          src={asset('assets/gato.webp')}
          width="1402"
          height="1122"
          alt="My Siamese cat bats a blue sphere into a wave of particles, then follows it around the orbit."
          fetchPriority="high"
        />
        <canvas aria-hidden="true" title="Pet her head or move through the particles" />
        <button
          className="orb-hit"
          type="button"
          aria-label="Toss the blue sphere"
          title="Drag the sphere and release it"
          onClick={(event) => {
            if (event.detail === 0) controller.current?.toss();
          }}
        />
        <button
          className="scribble"
          type="button"
          onClick={() => controller.current?.toss()}
          aria-label="Play with gravity and toss the sphere to the cat"
          aria-describedby="play-help"
        >
          <span>play with gravity</span>
          <svg aria-hidden="true" viewBox="0 0 58 52">
            <path d="M8 3Q4 25 30 24C51 23 31 2 28 20Q27 31 46 45M35 43q8 2 12 4l1-13" />
          </svg>
        </button>
        <span id="play-help" className="sr-only">
          Drag and release the sphere or press this button to toss it. Touch her head for a blink. Move
          through the wave to draw particles toward you.
        </span>
      </div>
    </div>
  );
}
