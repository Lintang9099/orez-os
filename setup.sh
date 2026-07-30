#!/bin/bash

echo "🚀 Creating Orez OS structure..."

mkdir -p src/app/'(auth)'/{login,register}
mkdir -p src/app/'(dashboard)'/{campaign,content,calendar,assets,reports,settings}
mkdir -p src/app/api

mkdir -p src/components/{ui,layout,common,cards,charts,forms,tables}

mkdir -p src/features/{auth,dashboard,workspace,campaign,content,calendar,assets,team,analytics,notification,ai}

mkdir -p src/{hooks,lib,providers,services,store,styles,types,config,database}

echo "✅ Done!"