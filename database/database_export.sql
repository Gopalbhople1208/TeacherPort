-- --------------------------------------------------------
-- Database: teacher_management_system
-- --------------------------------------------------------

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- --------------------------------------------------------
-- 1. Table structure for table `auth_user`
-- (Requirement #5: Basic user data)
-- --------------------------------------------------------

CREATE TABLE `auth_user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- 2. Table structure for table `teachers`
-- (Requirement #5: Rest of the data with 1-1 relationship)
-- --------------------------------------------------------

CREATE TABLE `teachers` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL,
  `university_name` varchar(255) NOT NULL,
  `gender` enum('Male','Female','Other') NOT NULL,
  `year_joined` year(4) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`), -- This ensures the 1-1 Relationship
  CONSTRAINT `fk_user_teacher` FOREIGN KEY (`user_id`) REFERENCES `auth_user` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- --------------------------------------------------------
-- Optional: Sample Data (Matching your screenshot)
-- --------------------------------------------------------

INSERT INTO `auth_user` (`id`, `first_name`, `last_name`, `email`, `password`, `created_at`) VALUES
(1, 'Rahul', 'Raut', 'rahulraut12@gmail.com', '$2y$10$VGlCEi4M3y5A6EPnBiRtluOe/GygEfPL/F...', '2026-03-28 14:29:37');

INSERT INTO `teachers` (`id`, `user_id`, `university_name`, `gender`, `year_joined`, `created_at`) VALUES
(1, 1, 'Jay ho hindu Run University', 'Male', 2024, '2026-03-28 14:29:37');

COMMIT;