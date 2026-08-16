import { useState } from "react";
import Header from "./components/Header";
import AddProject from "./components/Addproject";
import SearchProjects from "./components/SearchProjects";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");

  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Project 1",
      description: "Description of the project",
    },
    {
      id: 2,
      title: "Project 2",
      description: "Description of the project",
    },
    {
      id: 3,
      title: "Project 3",
      description: "Description of the project",
    },
  ]);

  function handleAddProject(event) {
    event.preventDefault();

    if (title.trim() === "" || description.trim() === "") {
      return;
    }

    const newProject = {
      id: Date.now(),
      title: title,
      description: description,
    };

    setProjects([...projects, newProject]);

    setTitle("");
    setDescription("");
  }

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase()) ||
    project.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <main>
        <AddProject
          title={title}
          description={description}
          onTitleChange={(event) => setTitle(event.target.value)}
          onDescriptionChange={(event) =>
            setDescription(event.target.value)
          }
          onAddProject={handleAddProject}
        />

        <div className="projects-container">
          <SearchProjects
            search={search}
            setSearch={setSearch}
          />

          <ProjectList projects={filteredProjects} />
        </div>
      </main>
    </div>
  );
}

export default App;