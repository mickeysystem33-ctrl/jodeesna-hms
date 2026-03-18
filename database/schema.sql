
CREATE TABLE users (
 id UUID PRIMARY KEY,
 name TEXT,
 username TEXT,
 password_hash TEXT,
 role TEXT
);

CREATE TABLE patients (
 id UUID PRIMARY KEY,
 patient_code TEXT,
 full_name TEXT,
 phone TEXT
);
