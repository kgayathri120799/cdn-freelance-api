import { useEffect, useState } from "react";
import axios from "axios";

interface Skill {
  id?: number;
  name: string;
}

interface Hobby {
  id?: number;
  name: string;
}

interface Freelancer {
  id: number;
  username: string;
  email: string;
  phoneNumber: string;
  archived: boolean;
  skillsets: Skill[] | string[];
  hobbies: Hobby[] | string[];
}

function App() {
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [hobbies, setHobbies] = useState<Hobby[]>([]);
  const [hobbyInput, setHobbyInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);


  const fetchFreelancers = async () => {
    try {
      const res = await axios.get<Freelancer[]>("http://localhost:3000/freelancers");
      setFreelancers(res.data);
    } catch (err) {
      console.error("Error fetching freelancers:", err);
    }
  };

  useEffect(() => {
    fetchFreelancers();
  }, []);


  const clearForm = () => {
    setEditingId(null);
    setUsername("");
    setEmail("");
    setPhoneNumber("");
    setSkills([]);
    setSkillInput("");
    setHobbies([]);
    setHobbyInput("");
  };


  const handleAddSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed === "") return;
    setSkills([...skills, { name: trimmed }]);
    setSkillInput("");
  };
  const removeSkill = (index: number) =>
    setSkills(skills.filter((_, i) => i !== index));

  const handleAddHobby = () => {
    const trimmed = hobbyInput.trim();
    if (trimmed === "") return;
    setHobbies([...hobbies, { name: trimmed }]);
    setHobbyInput("");
  };
  const removeHobby = (index: number) =>
    setHobbies(hobbies.filter((_, i) => i !== index));


  const handleAdd = async () => {
    try {
      await axios.post("http://localhost:3000/freelancers", {
        username,
        email,
        phoneNumber,
        archived: false,
        skillsets: skills,
        hobbies: hobbies,
      });
      clearForm();
      fetchFreelancers();
    } catch (err) {
      console.error("Error adding freelancer:", err);
    }
  };

  // Edit freelancer
  const handleEdit = (f: Freelancer) => {
    setEditingId(f.id);
    setUsername(f.username);
    setEmail(f.email);
    setPhoneNumber(f.phoneNumber);

    setSkills(
      f.skillsets.length
        ? f.skillsets.map((s) => (typeof s === "string" ? { name: s } : s))
        : []
    );
    setHobbies(
      f.hobbies.length
        ? f.hobbies.map((h) => (typeof h === "string" ? { name: h } : h))
        : []
    );
  };

 
  const handleUpdate = async () => {
    if (editingId === null) return;
    try {
      await axios.put(`http://localhost:3000/freelancers/${editingId}`, {
        username,
        email,
        phoneNumber,
        skillsets: skills,
        hobbies: hobbies,
      });
      clearForm();
      fetchFreelancers();
    } catch (err) {
      console.error("Error updating freelancer:", err);
    }
  };


  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://localhost:3000/freelancers/${id}`);
      fetchFreelancers();
    } catch (err) {
      console.error("Error deleting freelancer:", err);
    }
  };

  const getSkillNames = (skills: Skill[] | string[]) =>
    skills.map((s) => (typeof s === "string" ? s : s.name)).join(", ");
  const getHobbyNames = (hobbies: Hobby[] | string[]) =>
    hobbies.map((h) => (typeof h === "string" ? h : h.name)).join(", ");

  return (
    <div className="freelanceDirectory">
      <div className="freelancer">
        <h2>{editingId ? "Update Freelancer" : "Add Freelancer"}</h2>

        <input
          className="inputFields"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="inputFields"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="inputFields"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
        />

        {/* Skills input with inline tags */}
        <div className="input-container">
          {skills.length > 0 && (
            <div className="overlay-text">
              {skills.map((s, i) => (
                <span key={i} className="overlay-skill" onClick={() => removeSkill(i)}>
                  {s.name} x
                </span>
              ))}
            </div>
          )}
          <input
            className="inputFields"
            value={skillInput}
            placeholder={skills.length === 0 ? "Enter skills" : ""}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                handleAddSkill();
              }
            }}
          />
        </div>

        {/* Hobbies input with inline tags */}
        <div className="input-container">
          {hobbies.length > 0 && (
            <div className="overlay-text">
              {hobbies.map((h, i) => (
                <span key={i} className="overlay-skill" onClick={() => removeHobby(i)}>
                  {h.name} x
                </span>
              ))}
            </div>
          )}
          <input
            className="inputFields"
            value={hobbyInput}
            placeholder={hobbies.length === 0 ? "Enter hobbies" : ""}
            onChange={(e) => setHobbyInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                handleAddHobby();
              }
            }}
          />
        </div>

        {editingId ? (
          <button id="update-button" onClick={handleUpdate}>Update</button>
        ) : (
          <button id="add-button" onClick={handleAdd}>Add</button>
        )}
      </div>

      {/* Freelancer List */}
      <div className="freelancersList">
        <h2>Freelancer List</h2>
        {freelancers.length === 0 ? (
          <p>No freelancers found</p>
        ) : (
          <ul>
            {freelancers.map((f) => (
              <li key={f.id}>
                <strong>{f.username}</strong> — {f.email} — {f.phoneNumber} <br />
                Skills: {getSkillNames(f.skillsets)} <br />
                Hobbies: {getHobbyNames(f.hobbies)} <br />
                <button onClick={() => handleEdit(f)}>Edit</button>{" "}
                <button onClick={() => handleDelete(f.id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
