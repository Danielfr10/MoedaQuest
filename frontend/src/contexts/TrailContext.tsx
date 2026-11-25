import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from 'react';

import { missions as missionCatalog } from '@/data/missions';

export type MissionStatus = 'active' | 'locked' | 'completed';

export type TrailMission = {
  id: string;
  title: string;
  rewardCoins: number;
  rewardStars: number;
  order: number;
  status: MissionStatus;
};

export type SavingsGoal = {
  title: string;
  targetCoins: number;
};

type TrailContextValue = {
  childName: string;
  setChildName: (name: string) => void;
  coins: number;
  savedCoins: number;
  goal: SavingsGoal | null;
  missions: TrailMission[];
  stars: number;
  completeMission: (
    missionId: string
  ) => { coinsEarned: number; alreadyCompleted: boolean };
  saveGoal: (title: string, targetCoins: number) => void;
  depositAvailableCoins: () => number;
  deleteGoal: () => void;
};

const initialMissions: TrailMission[] = missionCatalog.map((mission, index) => ({
  id: mission.id,
  title: mission.title,
  rewardCoins: mission.rewardCoins,
  rewardStars: mission.rewardStars,
  order: mission.order,
  status: index === 0 ? 'active' : 'locked',
}));

const TrailContext = createContext<TrailContextValue>({
  childName: '',
  setChildName: () => {},
  coins: 0,
  savedCoins: 0,
  goal: null,
  missions: initialMissions,
  stars: 0,
  completeMission: () => ({ coinsEarned: 0, alreadyCompleted: false }),
  saveGoal: () => {},
  depositAvailableCoins: () => 0,
  deleteGoal: () => {},
});

export function TrailProvider({ children }: PropsWithChildren) {
  const [childName, setChildNameState] = useState('');
  const [coins, setCoins] = useState(0);
  const [stars, setStars] = useState(0);
  const [savedCoins, setSavedCoins] = useState(0);
  const [goal, setGoal] = useState<SavingsGoal | null>(null);
  const [missions, setMissionState] = useState<TrailMission[]>(initialMissions);
  const missionStateRef = useRef(missions);

  const setChildName = useCallback((name: string) => {
    setChildNameState(name.trim());
  }, []);

  const completeMission = useCallback((missionId: string) => {
    const currentMissions = missionStateRef.current;
    const missionIndex = currentMissions.findIndex(
      (mission) => mission.id === missionId
    );

    if (missionIndex < 0) {
      return { coinsEarned: 0, alreadyCompleted: false };
    }

    if (currentMissions[missionIndex].status === 'completed') {
      return { coinsEarned: 0, alreadyCompleted: true };
    }

    if (currentMissions[missionIndex].status !== 'active') {
      return { coinsEarned: 0, alreadyCompleted: false };
    }

    const missionDefinition = missionCatalog.find(
      (mission) => mission.id === missionId
    );
    if (!missionDefinition) {
      return { coinsEarned: 0, alreadyCompleted: false };
    }

    const nextMissions = currentMissions.map((mission, index) => {
      if (index === missionIndex) {
        return { ...mission, status: 'completed' as const };
      }
      if (
        index === missionIndex + 1 &&
        mission.status === 'locked'
      ) {
        return { ...mission, status: 'active' as const };
      }
      return mission;
    });

    missionStateRef.current = nextMissions;
    setMissionState(nextMissions);
    setCoins((currentCoins) => currentCoins + missionDefinition.rewardCoins);
    setStars((currentStars) => currentStars + missionDefinition.rewardStars);

    return {
      coinsEarned: missionDefinition.rewardCoins,
      alreadyCompleted: false,
    };
  }, []);

  const saveGoal = useCallback((title: string, targetCoins: number) => {
    setGoal({ title: title.trim(), targetCoins });
  }, []);

  const depositAvailableCoins = useCallback(() => {
    const depositedCoins = coins;
    if (depositedCoins > 0) {
      setSavedCoins((currentCoins) => currentCoins + depositedCoins);
      setCoins(0);
    }
    return depositedCoins;
  }, [coins]);

  const deleteGoal = useCallback(() => {
    setCoins((currentCoins) => currentCoins + savedCoins);
    setSavedCoins(0);
    setGoal(null);
  }, [savedCoins]);

  const value = useMemo(
    () => ({
      childName,
      setChildName,
      coins,
      stars,
      savedCoins,
      goal,
      missions,
      completeMission,
      saveGoal,
      depositAvailableCoins,
      deleteGoal,
    }),
    [
      childName,
      setChildName,
      coins,
      stars,
      savedCoins,
      goal,
      missions,
      completeMission,
      saveGoal,
      depositAvailableCoins,
      deleteGoal,
    ]
  );

  return <TrailContext.Provider value={value}>{children}</TrailContext.Provider>;
}

export function useTrail() {
  return useContext(TrailContext);
}
