import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage, Html, useProgress } from "@react-three/drei";

function Loader() {
    const { progress } = useProgress();
    return <Html center>{progress.toFixed(0)}%</Html>;
}

function Model({ url }) {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />
}

function ModelViewer({ url, w, h }) {
    return (
        <>
            <div style={{ width: w, height: h }}>
                <Canvas camera={{ fov: 45, position: [0, 1, 5] }}>
                    <Suspense fallback={<Loader />}>
                        <Stage environment="city" intensity={0.6} adjustCamera>
                            <Model url={url} />
                        </Stage>
                    </Suspense>
                    <OrbitControls
                        makeDefault
                        autoRotate
                        enableZoom={false}
                        enablePan={false}
                    />
                </Canvas>
            </div>
        </>
    );
}

export default ModelViewer