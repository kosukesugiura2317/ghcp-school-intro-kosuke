import { useEffect, useState } from 'react';

export type DeviceProfile = {
  isMobile: boolean;
  isLowPower: boolean;
  useFallback3D: boolean;
};

function readProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return { isMobile: false, isLowPower: false, useFallback3D: false };
  }

  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency ?? 8;
  const isMobile = width <= 900;
  const isLowPower = cores <= 4;

  return {
    isMobile,
    isLowPower,
    useFallback3D: isMobile || isLowPower,
  };
}

export function useDeviceProfile() {
  const [profile, setProfile] = useState<DeviceProfile>(() => readProfile());

  useEffect(() => {
    const onResize = () => setProfile(readProfile());
    onResize();

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return profile;
}
