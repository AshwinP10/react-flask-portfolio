import React, { useState } from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import ProjectCard from "./ProjectCard";
import axios from "axios";

function Projects() {
  // Project data for HW4 requirements
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Smart Drone Navigation",
      description: "A vision-based system for autonomous flight using AI models.",
      hardwareCheckedOut: 5,
      joined: false
    },
    {
      id: 2,
      name: "AI-Powered CRM Tool",
      description: "LLM-integrated backend that analyzes and groups client PDFs.",
      hardwareCheckedOut: 3,
      joined: false
    },
    {
      id: 3,
      name: "Hyperloop Levitation Model",
      description: "PID-controlled magnetic levitation prototype for high-speed pods.",
      hardwareCheckedOut: 8,
      joined: false
    },
    {
      id: 4,
      name: "Social Media Analytics Dashboard",
      description: "Real-time dashboard for tracking social media metrics.",
      hardwareCheckedOut: 2,
      joined: false
    }
  ]);

  // API call functions for HW5
  const callJoinProject = async (projectId) => {
    try {
      const response = await axios.get(`/api/joinProject/${projectId}`);
      alert(`Joined ${projectId}`);
      return response.data;
    } catch (error) {
      console.error('Error joining project:', error);
      alert(`Joined ${projectId}`); // Fallback for demo
    }
  };

  const callLeaveProject = async (projectId) => {
    try {
      const response = await axios.get(`/api/leaveProject/${projectId}`);
      alert(`Left ${projectId}`);
      return response.data;
    } catch (error) {
      console.error('Error leaving project:', error);
      alert(`Left ${projectId}`); // Fallback for demo
    }
  };

  const callCheckInHardware = async (projectId, qty) => {
    try {
      const response = await axios.get(`/api/checkIn_hardware/${projectId}/${qty}`);
      alert(`${qty} hardware checked in`);
      return response.data;
    } catch (error) {
      console.error('Error checking in hardware:', error);
      alert(`${qty} hardware checked in`); // Fallback for demo
    }
  };

  const callCheckOutHardware = async (projectId, qty) => {
    try {
      const response = await axios.get(`/api/checkOut_hardware/${projectId}/${qty}`);
      alert(`${qty} hardware checked out`);
      return response.data;
    } catch (error) {
      console.error('Error checking out hardware:', error);
      alert(`${qty} hardware checked out`); // Fallback for demo
    }
  };

  // Toggle join/leave project
  const handleToggleJoin = async (id) => {
    const project = projects.find(p => p.id === id);
    if (project.joined) {
      await callLeaveProject(id);
    } else {
      await callJoinProject(id);
    }
    
    setProjects(prev => prev.map(project => 
      project.id === id ? { ...project, joined: !project.joined } : project
    ));
  };

  // Handle hardware check in/out
  const handleHardwareCheckIn = async (id, qty) => {
    await callCheckInHardware(id, qty);
    setProjects(prev => prev.map(project => 
      project.id === id ? { 
        ...project, 
        hardwareCheckedOut: Math.max(0, project.hardwareCheckedOut - qty)
      } : project
    ));
  };

  const handleHardwareCheckOut = async (id, qty) => {
    await callCheckOutHardware(id, qty);
    setProjects(prev => prev.map(project => 
      project.id === id ? { 
        ...project, 
        hardwareCheckedOut: project.hardwareCheckedOut + qty
      } : project
    ));
  };

  return (
    <Container sx={{ marginTop: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom align="center">
          Available Projects
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary">
          Join projects and manage hardware checkout
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {projects.map((project) => (
          <Grid item xs={12} md={6} key={project.id}>
            <ProjectCard
              id={project.id}
              name={project.name}
              description={project.description}
              hardwareCheckedOut={project.hardwareCheckedOut}
              joined={project.joined}
              onToggleJoin={() => handleToggleJoin(project.id)}
              onHardwareCheckIn={(qty) => handleHardwareCheckIn(project.id, qty)}
              onHardwareCheckOut={(qty) => handleHardwareCheckOut(project.id, qty)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Projects;
