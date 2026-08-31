"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  useEffect(() => { fetch('/api/admin/projects').then(res=>res.json()).then(data=>setProjects(data)); }, []);
  return <div className="p-10"><h1>Projeler ({projects.length})</h1></div>;
}