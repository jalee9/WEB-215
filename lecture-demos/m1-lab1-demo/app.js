import { clients } from "./data.js";

const formatClient = ({ name, email }) => {
  return `${name} (${email})`;
};

const lookupClientById = (id) => {
  const numericId = Number(id);

  const result = clients.find((client) => client.id === numericId);

  if (!result) {
    return `Lookup failed: No client found for id=${numericId}`;
  }

  return `Client Found: ${formatClient(result)}`;
};

// Demo tests
console.log(lookupClientById(20));
console.log(lookupClientById(999));