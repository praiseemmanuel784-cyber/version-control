# To learn more about how to use Nix to configure your environment
# see: https://developers.google.com/idx/guides/customize-idx-env
{ pkgs, ... }: {
  # Which nixpkgs channel to use.
  channel = "stable-24.11"; # or "unstable"
  # Use https://search.nixos.org/packages to find packages
  packages = [
    pkgs.postgresql_16
    pkgs.nodejs_22
  ];
  # Sets environment variables in the workspace
  env = {
    # Set the database URL for Prisma
    DATABASE_URL = "postgres://postgres:postgres@localhost:5432/praiseken";
    # Define the data directory for PostgreSQL
    PGDATA = "$HOME/.local/share/postgres";
    # Firebase
    NEXT_PUBLIC_FIREBASE_API_KEY = "your-api-key";
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = "your-auth-domain";
    NEXT_PUBLIC_FIREBASE_PROJECT_ID = "your-project-id";
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = "your-storage-bucket";
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = "your-messaging-sender-id";
    NEXT_PUBLIC_FIREBASE_APP_ID = "your-app-id";
  };
  idx = {
    # Search for the extensions you want on https://open-vsx.org/ and use "publisher.id"
    extensions = [
      "google.gemini-cli-vscode-ide-companion"
    ];

    # Workspace lifecycle hooks
    workspace = {
      # Runs when a workspace is first created
      onCreate = {
        # Initialize the database cluster if it doesn't exist
        init-db = ''
          if [ ! -d "$PGDATA" ]; then
            mkdir -p "$HOME/.local/share"
            initdb -D "$PGDATA" -U postgres --no-locale
            echo "host all all 127.0.0.1/32 trust" >> "$PGDATA/pg_hba.conf"
            pg_ctl -D "$PGDATA" -l logfile start
            createdb praiseken -U postgres
          fi
        '';
        npm-install = "npm install";
        default.openFiles = [ ".idx/dev.nix" "README.md" ];
      };

      # Runs when the workspace is (re)started
      onStart = {
        # Always start the database service
        start-db = "pg_ctl -D $PGDATA -l logfile start || true";
        dev-server = "npm run dev";
      };
    };
    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };
  };
}
