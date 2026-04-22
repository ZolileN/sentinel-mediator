# Sentinel Mediator

A Node.js service designed to "drip" patient data from local Tier.Net (SQL Server) 
instances to the CoCareSync cloud.

## Setup
1. Install SQL Server 2022/2025 on Ubuntu.
2. Run `npm install`.
3. Configure your `.env` file (see `.env.example`).
4. Run `node src/app.js`.

## Features
- **Luhn Algorithm Validation**: Ensures only valid South African IDs are processed.
- **SQL-to-JSON Transformation**: Formats local data for API consumption.