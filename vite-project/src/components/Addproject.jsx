function AddProject(props) {
  const {
    title,
    description,
    onTitleChange,
    onDescriptionChange,
    onAddProject,
  } = props;

  return (
    <section className="project-section">
      <h2>Add Project</h2>

      <form onSubmit={onAddProject}>
        <label>Title</label>

        <input
          value={title}
          onChange={onTitleChange}
        />

        <label>Description</label>

        <textarea
          value={description}
          onChange={onDescriptionChange}
        />

        <button type="submit">Add</button>
      </form>
    </section>
  );
}

export default AddProject;