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
    skillpoints INT NOT NULL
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
    reward_points INT NOT NULL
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
(1, 'Arya Stark', 3, 'Stark', 250),
(1, 'Jon Snow', 5, 'Stark', 500),
(2, 'Daenerys Targaryen', 6, 'Targaryen', 750),
(3, 'Tyrion Lannister', 4, 'Lannister', 300),
(3, 'Brienne of Tarth', 3, 'Tarth', 200),
(4, 'Jaime Lannister', 4, 'Lannister', 400),
(4, 'Sandor Clegane', 5, 'Clegane', 450),
(5, 'Sansa Stark', 2, 'Stark', 150),
(5, 'Cersei Lannister', 6, 'Lannister', 600),
(6, 'Bran Stark', 7, 'Stark', 800);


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

INSERT INTO Quest (name, description, required_skillpoints, reward_points) VALUES 
('Defend Winterfell', 'Protect the northern stronghold from invaders.', 200, 100),
('Retrieve the Dragonglass', 'Collect dragonglass from Dragonstone.', 150, 75),
('Escort the Caravan', 'Safely escort supplies to King’s Landing.', 100, 50),
('Hunt the White Walkers', 'Eliminate a band of White Walkers.', 300, 150),
('Spy on Rivals', 'Gather intelligence on rival houses.', 50, 30),
('Rebuild the Wall', 'Help repair the Wall at Castle Black.', 250, 120),
('Forge Alliances', 'Build alliances among noble houses.', 200, 100),
('Rescue Hostages', 'Rescue hostages taken by the enemy.', 180, 90),
('Tame a Dragon', 'Prove yourself worthy to tame a dragon.', 400, 200),
('Conquer a Castle', 'Lead your forces to take over a castle.', 350, 175);

`;

pool.query(SQLSTATEMENT, (error, results, fields) => {
    if (error) {
        console.error("Error creating tables:", error);
    } else {
        console.log("Tables created successfully:", results);
    }
    process.exit();
});
