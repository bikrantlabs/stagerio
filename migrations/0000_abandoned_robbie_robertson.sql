CREATE TABLE `images` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`folderId` integer NOT NULL,
	`name` text NOT NULL,
	`path` text NOT NULL,
	`height` integer,
	`width` integer,
	`size` text NOT NULL,
	`birthDate` text NOT NULL,
	`createdAt` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`folderId`) REFERENCES `watchedFolders`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `images_path_unique` ON `images` (`path`);--> statement-breakpoint
CREATE TABLE `thumbnails` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`imageId` integer NOT NULL,
	`height` integer NOT NULL,
	`width` integer NOT NULL,
	`data` blob NOT NULL,
	FOREIGN KEY (`imageId`) REFERENCES `images`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `thumbnails_imageId_unique` ON `thumbnails` (`imageId`);--> statement-breakpoint
CREATE TABLE `watchedFolders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`folderName` text NOT NULL,
	`folderPath` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `watchedFolders_folderPath_unique` ON `watchedFolders` (`folderPath`);