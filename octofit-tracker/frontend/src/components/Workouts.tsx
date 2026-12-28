import { useEffect, useState } from 'react';
import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';

type Workout = { title: string; reason: string };

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    getJson<{ suggestions: Workout[] }>('/api/workouts/suggestions/mona%40example.com')
      .then(({ suggestions }) => setWorkouts(suggestions))
      .catch(() => setError('Unable to load workout suggestions'))
      .finally(() => setLoading(false));
  }, []);
  return <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
    {loading && <p role="status">Loading workout suggestions...</p>}
    {!loading && error && <p role="alert">Unable to load workout suggestions: {error}</p>}
    {!loading && !error && workouts.length === 0 && <p>No workout suggestions found.</p>}
    {!loading && !error && workouts.map((workout, index) => <p key={index}>{workout.title} - {workout.reason}</p>)}
  </CapabilityCard>;
}
