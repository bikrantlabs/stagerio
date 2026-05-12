PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_watchedFolders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`folderName` text NOT NULL,
	`folderPath` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `__new_watchedFolders`("id", "folderName", "folderPath") SELECT "id", "folderName", "folderPath" FROM `watchedFolders`;--> statement-breakpoint
DROP TABLE `watchedFolders`;--> statement-breakpoint
ALTER TABLE `__new_watchedFolders` RENAME TO `watchedFolders`;--> statement-breakpoint
PRAGMA foreign_keys=ON;