CREATE TABLE `seed_meta` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_images` (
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
INSERT INTO `__new_images`("id", "folderId", "name", "path", "height", "width", "size", "birthDate", "createdAt") SELECT "id", "folderId", "name", "path", "height", "width", "size", "birthDate", "createdAt" FROM `images`;--> statement-breakpoint
DROP TABLE `images`;--> statement-breakpoint
ALTER TABLE `__new_images` RENAME TO `images`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `images_path_unique` ON `images` (`path`);