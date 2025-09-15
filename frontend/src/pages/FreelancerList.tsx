import { useEffect, useState } from "react";
import axios from "axios";

interface Freelancer {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  archived: boolean;
}

export default function FreelancerList() {
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  useEffect(() => {
    axios.get<Freelancer[]>("http://localhost:3000/freelancers")
      .then(r => setFreelancers(r.data))
      .catch(console.error);
  }, []);
  return (
    <div>
      <h2>Freelancers</h2>
      <ul>
        {freelancers.map(f => <li key={f.id}>{f.username} ({f.email})</li>)}
      </ul>
    </div>
  );
}
