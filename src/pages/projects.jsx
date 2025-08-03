import React from 'react';

function Projects() {
  const styles = {
    container: {
      padding: '40px',
      fontFamily: 'Segoe UI, Roboto, sans-serif',
      backgroundColor: '#ffffff',
      color: '#333',
      maxWidth: '900px',
      margin: '0 auto',
    },
    header: {
      borderBottom: '3px solid orange',
      marginBottom: '30px',
      paddingBottom: '10px',
      color: '#333',
    },
    section: {
      marginBottom: '40px',
    },
    subHeading: {
      fontSize: '22px',
      color: '#222',
      marginBottom: '10px',
      borderLeft: '4px solid orange',
      paddingLeft: '12px',
    },
    paragraph: {
      lineHeight: '1.6',
      marginBottom: '20px',
    },
    list: {
      paddingLeft: '20px',
      marginBottom: '20px',
    },
    listItem: {
      marginBottom: '10px',
    },
    buttonLink: {
      display: 'inline-block',
      backgroundColor: 'orange',
      color: 'white',
      padding: '10px 20px',
      borderRadius: '5px',
      textDecoration: 'none',
      fontWeight: 'bold',
      marginTop: '10px',
    },
    techTags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '20px',
    },
    techTag: {
      backgroundColor: '#f0f0f0',
      color: '#222',
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '14px',
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>My Work & Interests</h1>

      {/* Interests */}
      <section style={styles.section}>
        <h2 style={styles.subHeading}>Tech Interests & Values</h2>
        <p style={styles.paragraph}>
          I’m a passionate developer who values clean code, collaboration, and real-world impact. I enjoy building both frontend and backend systems with a focus on maintainability and performance.
        </p>
        <div style={styles.techTags}>
          <span style={styles.techTag}>React</span>
          <span style={styles.techTag}>PHP</span>
          <span style={styles.techTag}>Laravel</span>
          <span style={styles.techTag}>C / C++</span>
          <span style={styles.techTag}>Visual Basic</span>
          <span style={styles.techTag}>Full Stack</span>
          <span style={styles.techTag}>Team Collaboration</span>
        </div>
        <p style={styles.paragraph}>
          I strive to build applications that solve real problems, and I enjoy learning new technologies and improving existing workflows.
        </p>
      </section>

      {/* Projects */}
      <section style={styles.section}>
        <h2 style={styles.subHeading}>Featured Project</h2>
        <p style={styles.paragraph}>
          <strong>Church Institution Platform</strong><br />
          A full-stack application developed in collaboration with other developers for a church-based institution. 
          It features a backend built with <strong>PHP</strong> and <strong>Laravel</strong>, and a modern frontend powered by <strong>React</strong>. 
          This platform helps the institution manage their data, communication, and content efficiently.
        </p>
        <a
          href="https://github.com/RamspheldOnyangoOchieng/DeKUSDA-Website"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.buttonLink}
        >
          View Project
        </a>
      </section>
    </div>
  );
}

export default Projects;
