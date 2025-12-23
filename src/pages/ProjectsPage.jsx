import { useNavigate } from "react-router-dom";
import { Container, List, ListItemButton, Typography } from "@mui/material";

const dummyProjects = [
  { id: "1", name: "Sprint Manager" },
  { id: "2", name: "AI Dashboard" },
];

export default function ProjectsPage() {
  const navigate = useNavigate();

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        My Projects
      </Typography>

      <List>
        {dummyProjects.map((project) => (
          <ListItemButton
            key={project.id}
            onClick={() => navigate(`/project/${project.id}`)}
          >
            {project.name}
          </ListItemButton>
        ))}
      </List>
    </Container>
  );
}
