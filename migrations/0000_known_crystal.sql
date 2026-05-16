CREATE TABLE `borders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`color` text DEFAULT '#000000' NOT NULL,
	`radius` integer DEFAULT 8 NOT NULL,
	`width` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `effect_presets` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`solidBackgroundId` integer NOT NULL,
	`borderId` integer NOT NULL,
	`shadowId` integer NOT NULL,
	`padding` integer DEFAULT 32 NOT NULL,
	FOREIGN KEY (`solidBackgroundId`) REFERENCES `solid_backgrounds`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`borderId`) REFERENCES `borders`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`shadowId`) REFERENCES `shadows`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `images` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`folderId` integer NOT NULL,
	`name` text NOT NULL,
	`path` text NOT NULL,
	`height` integer DEFAULT 100 NOT NULL,
	`width` integer DEFAULT 100 NOT NULL,
	`size` text NOT NULL,
	`birthDate` text NOT NULL,
	`createdAt` text DEFAULT (CURRENT_TIMESTAMP),
	FOREIGN KEY (`folderId`) REFERENCES `watchedFolders`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `images_path_unique` ON `images` (`path`);--> statement-breakpoint
CREATE TABLE `seed_meta` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `shadows` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`color` text NOT NULL,
	`alpha` integer DEFAULT 1 NOT NULL,
	`offsetX` integer DEFAULT 5 NOT NULL,
	`offsetY` integer DEFAULT 5 NOT NULL,
	`blur` integer DEFAULT 10 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `solid_backgrounds` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`color` text NOT NULL,
	`alpha` integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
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