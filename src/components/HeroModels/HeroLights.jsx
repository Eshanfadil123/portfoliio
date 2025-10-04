import * as THREE from 'three';

const HeroLights = () => {
    return (
        <>
            {/* MAIN SPOTLIGHT - Overhead Cone Light */}
            <spotLight
                position={[1.5, 5, 1]}
                angle={0.7}
                intensity={30}
                penumbra={1}
                distance={10}
                decay={2}
                castShadow
                color={'#cf6aff'}
            />

            {/* SECONDARY FILL LIGHT - Purple/Pink Tone */}
            <spotLight
                position={[-2, 4, 2]}
                angle={1}
                intensity={10}
                penumbra={0.5}
                distance={10}
                decay={2}
                color={'#9d4edd'}
            />

            {/* SUBTLE BACKLIGHT - From behind, subtle tone */}
            <spotLight
                position={[3, 3, -3]}
                angle={1}
                intensity={5}
                penumbra={0.3}
                distance={10}
                decay={2}
                color={'#7209b7'}
            />

            <pointLight
             position={[0, 2, -2]}
             intensity={10}
             color='#7209b7'
            />
            <pointLight
            position={[1, 2, -2]}
            intensity={10}
            color='#0d00a4'
            />

            {/* Optional slight ambient for visibility */}
            <ambientLight intensity={0.1} color="#ffffff" />
        </>
    );
};

export default HeroLights;
