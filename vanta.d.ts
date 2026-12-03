declare module 'vanta/dist/vanta.net.min' {
  const VantaNet: (options: Record<string, unknown>) => {
    destroy: () => void;
    resize?: () => void;
    setOptions?: (options: Record<string, unknown>) => void;
  };
  export default VantaNet;
}

declare module 'vanta/dist/vanta.fog.min' {
  const VantaFog: (options: Record<string, unknown>) => {
    destroy: () => void;
    resize?: () => void;
    setOptions?: (options: Record<string, unknown>) => void;
  };
  export default VantaFog;
}
