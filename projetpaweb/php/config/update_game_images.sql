-- Script SQL pour mettre à jour toutes les images des jeux
-- Copiez-collez ce script dans phpMyAdmin -> SQL

USE gamestore_db;

-- Mettre à jour les images des jeux
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/945360/header.jpg' WHERE title = 'Among Us';
UPDATE games SET image = 'https://cdn1.epicgames.com/offer/2593f1b4c6b84748ad372b56d0e826a2/EGS_ApexLegends_RespawnEntertainment_S1_2560x1440-9d9f896e5a7fc9bc9b1b65e5e4c9e949' WHERE title = 'Apex Legends';
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg' WHERE title = 'Counter-Strike: Global Offensive';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202111/3013/cKZ4tKNFj9C00giTzYtH8PF1.png' WHERE title = 'Cyberpunk 2077';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202110/2000/aGhopp3MHppi7kooGE2Dtt8C.png' WHERE title = 'Elden Ring';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/eeJKyQmnaXaQYO2PkMfz2aQG.png' WHERE title = 'FIFA 23';
UPDATE games SET image = 'https://cdn1.epicgames.com/offer/5da569c8b3894c1f95d46f5e31f65bb8/EGS_ForzaHorizon5StandardEdition_PlaygroundGames_S1_2560x1440-fe5a2e4e4a0f2e90e42e5e618f8c98e6' WHERE title = 'Forza Horizon 5';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202207/1210/4xJ8XB3bi888QTLZYdl7Oi0s.png' WHERE title = 'God of War';
UPDATE games SET image = 'https://media.rockstargames.com/rockstargames-newsite/img/global/games/fob/1280/V.jpg' WHERE title = 'Grand Theft Auto V';
UPDATE games SET image = 'https://media.rockstargames.com/rockstargames-newsite/img/global/games/fob/1280/V.jpg' WHERE title = 'GTA V';
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg' WHERE title = 'Hollow Knight';
UPDATE games SET image = 'https://cdn1.epicgames.com/offer/24b9b5e323bc40eea252a10cdd3b2f10/EGS_LeagueofLegends_RiotGames_S1_2560x1440-80471666c140f790f28dff68d72c384b' WHERE title = 'League of Legends';
UPDATE games SET image = 'https://www.minecraft.net/content/dam/games/minecraft/key-art/Homepage_Discover-Minecraft-1248x702.jpg' WHERE title = 'Minecraft';
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg' WHERE title = 'Portal 2';
UPDATE games SET image = 'https://media.rockstargames.com/rockstargames-newsite/img/global/games/fob/1280/reddeadredemption2.jpg' WHERE title = 'Red Dead Redemption 2';
UPDATE games SET image = 'https://cdn1.epicgames.com/offer/9773aa1aa54f4f7b80e44bef04986cea/EGS_RocketLeague_PsyonixLLC_S1_2560x1440-5ecf921d8e42cf98c4e1c5f98a9e0bf5' WHERE title = 'Rocket League';
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg' WHERE title = 'Stardew Valley';
UPDATE games SET image = 'https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg' WHERE title = 'Terraria';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eEczyEMDd2BLa3dtkGJVE9Id.png' WHERE title = 'The Last of Us Part I';
UPDATE games SET image = 'https://image.api.playstation.com/vulcan/ap/rnd/202211/0711/kh4MUIuMmHlktOHar3lVl6rY.png' WHERE title = 'The Witcher 3';
UPDATE games SET image = 'https://cdn1.epicgames.com/offer/cbd5b3d310a54b12bf3fe8c41994174f/EGS_VALORANT_RiotGames_S1_2560x1440-79f51328d49e0c9dfc7e728ac44774b1' WHERE title = 'Valorant';
