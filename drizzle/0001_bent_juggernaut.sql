CREATE TABLE `category_preferences` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`study_watch_time` int NOT NULL DEFAULT 0,
	`game_watch_time` int NOT NULL DEFAULT 0,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `category_preferences_id` PRIMARY KEY(`id`),
	CONSTRAINT `category_preferences_user_id_unique` UNIQUE(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `favorites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`video_id` varchar(64) NOT NULL,
	`video_title` text,
	`video_thumbnail` text,
	`category` varchar(64),
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `favorites_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `user_settings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`preferred_quality` varchar(16) NOT NULL DEFAULT '720p',
	`preferred_play_mode` varchar(32) NOT NULL DEFAULT 'embed',
	`theme` varchar(16) NOT NULL DEFAULT 'light',
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `user_settings_id` PRIMARY KEY(`id`),
	CONSTRAINT `user_settings_user_id_unique` UNIQUE(`user_id`)
);
--> statement-breakpoint
CREATE TABLE `watch_history` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`video_id` varchar(64) NOT NULL,
	`video_title` text,
	`video_thumbnail` text,
	`video_duration` int,
	`category` varchar(64),
	`watched_at` timestamp NOT NULL DEFAULT (now()),
	`watch_duration` int,
	CONSTRAINT `watch_history_id` PRIMARY KEY(`id`)
);
