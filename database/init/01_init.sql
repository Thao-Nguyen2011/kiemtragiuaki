-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    major VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO students (name, email, major) VALUES
    ('Nguyễn Thảo', 'thao@student.com', 'Computer Science'),
    ('Trần Minh', 'minh@student.com', 'Information Technology'),
    ('Phạm Linh', 'linh@student.com', 'Software Engineering')
ON CONFLICT DO NOTHING;

-- Create index for email
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);
