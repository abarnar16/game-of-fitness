const pool = require("../services/db");

const SQLSTATEMENT = `
DROP TABLE IF EXISTS UserArtifact;
DROP TABLE IF EXISTS UserQuest;
DROP TABLE IF EXISTS User;
DROP TABLE IF EXISTS FitnessChallenge;
DROP TABLE IF EXISTS UserCompletion;
DROP TABLE IF EXISTS Characters;
DROP TABLE IF EXISTS Artifact;
DROP TABLE IF EXISTS Quest;
DROP TABLE IF EXISTS ChallengeReviews;




CREATE TABLE User (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username TEXT,
    email TEXT NOT NULL,
    password TEXT NOT NULL,
    skillpoints INT
);

CREATE TABLE FitnessChallenge (
    challenge_id INT AUTO_INCREMENT PRIMARY KEY,
    creator_id INT NOT NULL,
    challenge TEXT NOT NULL,
    skillypoints INT NOT NULL
);

CREATE TABLE UserCompletion (
    complete_id INT AUTO_INCREMENT PRIMARY KEY,
    challenge_id INT NOT NULL,
    user_id INT NOT NULL,
    completed BOOL NOT NULL,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);

CREATE TABLE Characters (
    character_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    name TEXT NOT NULL,
    level INT DEFAULT 1,
    house TEXT NOT NULL,
    experience_points INT 
);

CREATE TABLE Artifact (
    artifact_id INT AUTO_INCREMENT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    rarity TEXT NOT NULL,
    power INT NOT NULL
);

CREATE TABLE Quest (
    quest_id INT AUTO_INCREMENT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    required_skillpoints INT NOT NULL,
    reward_points INT NOT NULL,
    level INT NOT NULL CHECK (level > 0) -- Ensures level is always positive
);


CREATE TABLE UserArtifact (
    user_artifact_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    character_id INT NOT NULL,
    artifact_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES User(user_id),
    FOREIGN KEY (character_id) REFERENCES Characters(character_id),
    FOREIGN KEY (artifact_id) REFERENCES Artifact(artifact_id)
);


CREATE TABLE UserQuest (
    user_quest_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    character_id INT NOT NULL,
    quest_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES User(user_id),
    FOREIGN KEY (character_id) REFERENCES Characters(character_id),
    FOREIGN KEY (quest_id) REFERENCES Quest(quest_id)
);

CREATE TABLE ChallengeReviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    challenge_id INT NOT NULL,
    user_id INT NOT NULL,
    review TEXT NOT NULL,
    stars INT CHECK (stars BETWEEN 1 AND 5)
);



INSERT INTO FitnessChallenge (creator_id, challenge, skillpoints) VALUES 
(1, 'Complete 2.4km within 15 minutes', 50),
(1, 'Cycle around the island for at least 50 km', 100),
(2, 'Complete a full marathon (42.2km)', 200),
(2, 'Hold a plank for 5 minutes', 50),
(2, 'Perform 100 push-ups in one session', 75);

INSERT INTO Characters (user_id, name, level, house, experience_points) VALUES 
(1, 'Arya Stark', 1, 'Stark', 100),
(1, 'Jon Snow', 1, 'Stark', 100),
(2, 'Daenerys Targaryen', 1, 'Targaryen', 100),
(3, 'Tyrion Lannister', 1, 'Lannister', 100),
(3, 'Brienne of Tarth', 1, 'Tarth', 100),
(4, 'Jaime Lannister', 1, 'Lannister', 100),
(4, 'Sandor Clegane', 1, 'Clegane', 100),
(5, 'Sansa Stark', 1, 'Stark', 100),
(5, 'Cersei Lannister', 1, 'Lannister', 100),
(6, 'Bran Stark', 1, 'Stark', 100);


INSERT INTO Artifact (name, description, rarity, power) VALUES 
('Valyrian Sword', 'A powerful sword forged from Valyrian steel.', 'Legendary', 100),
('Dragonglass Dagger', 'A weapon effective against White Walkers.', 'Rare', 50),
('Golden Hand', 'A symbolic artifact of House Lannister.', 'Epic', 70),
('Three-Eyed Raven Amulet', 'An amulet that enhances foresight.', 'Legendary', 120),
('Direwolf Cloak', 'A warm cloak providing protection.', 'Common', 20),
('Dragonscale Armor', 'Armor made from dragon scales.', 'Epic', 90),
('Horn of Winter', 'A mystical horn with unknown powers.', 'Rare', 60),
('Wildfire Potion', 'An explosive liquid.', 'Rare', 80),
('Crown of the Seven Kingdoms', 'The crown of a true ruler.', 'Legendary', 150),
('Raven Scroll', 'A scroll that carries secret messages.', 'Common', 30);

INSERT INTO Quest (name, description, required_skillpoints, reward_points, level) VALUES 
('Escort the Caravan', 'Safely escort supplies to King’s Landing.', 100, 50, 4),
('Spy on Rivals', 'Gather intelligence on rival houses.', 50, 30, 6),
('Retrieve the Dragonglass', 'Collect dragonglass from Dragonstone.', 150, 75, 8),
('Forge Alliances', 'Build alliances among noble houses.', 200, 100, 10),
('Rescue Hostages', 'Rescue hostages taken by the enemy.', 180, 90, 15);



`;

pool.query(SQLSTATEMENT, (error, results, fields) => {
    if (error) {
        console.error("Error creating tables:", error);
    } else {
        console.log("Tables created successfully:", results);
    }
    process.exit();
});
