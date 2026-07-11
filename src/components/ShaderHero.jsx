import { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } from 'shaders/react'

// Full-screen animated shader stack for the hero background.
// Layer order (bottom -> top): Swirl (base texture) + ChromaFlow (cursor-reactive
// liquid) get refracted through FlutedGlass, then FilmGrain lays a fine analog
// grain over the whole composite. Accent color is Gold (#C9A227) in place of the
// original orange, everything else keeps the same settings.
export default function ShaderHero({ className = '' }) {
  return (
    <Shader className={className}>
      <FilmGrain strength={0.35} bias={1.5} animated>
        <FlutedGlass
          shape="bars"
          angle={0}
          frequency={14}
          softness={0.6}
          speed={0.05}
          refraction={1.2}
          aberration={0.15}
          lightAngle={30}
          highlight={0.15}
          highlightSoftness={0.4}
          highlightColor="#ffffff"
          edges="mirror"
        >
          <Swirl
            colorA="#0F172A"
            colorB="#C9A227"
            speed={0.3}
            detail={2}
            blend={40}
            colorSpace="oklch"
          />
          <ChromaFlow
            baseColor="#0F172A"
            upColor="#C9A227"
            downColor="#C9A227"
            leftColor="#0F172A"
            rightColor="#C9A227"
            intensity={0.4}
            radius={4}
            momentum={40}
          />
        </FlutedGlass>
      </FilmGrain>
    </Shader>
  )
}
