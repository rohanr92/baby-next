"use client";

import { useSession } from 'next-auth/react';
// import React from 'react';

const Session = () => {
  const session = useSession();

console.log(session);


  if (session.status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Not logged in</p>;

  return (
    <div>
      <h2>Session Data</h2>
      <pre className="border-2 border-black rounded-2xl p-3">
        {JSON.stringify(session, null, 2, session.status)}
      </pre>
    </div>
  );
};

export default Session;