
// Divide records into smaller batches
function createBatches(records, batchSize) {
    const batches = [];

    for (let i = 0; i < records.length; i += batchSize) {
        batches.push(records.slice(i, i + batchSize));
    }

    return batches;
}

// Send one employee record to external API
async function sendEmployee(employee) {
    const response = await fetch("https://external-api.com/employees", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    });

    if (!response.ok) {
        throw new Error(`API failed with status ${response.status}`);
    }

    return await response.json();
}

// Main batch processing function
async function processEmployees(employees) {
    const batchSize = 10;

    const batches = createBatches(employees, batchSize);

    const successRecords = [];
    const failedRecords = [];

    // Process one batch at a time
    for (const batch of batches) {

        // Process 10 records concurrently
        const results = await Promise.allSettled(
            batch.map(employee => sendEmployee(employee))
        );

        results.forEach((result, index) => {

            if (result.status === "fulfilled") {
                successRecords.push(batch[index].id);
            } else {
                failedRecords.push({
                    id: batch[index].id,
                    error: result.reason.message
                });
            }

        });
    }

    return {
        totalRecords: employees.length,
        successCount: successRecords.length,
        failureCount: failedRecords.length,
        successRecords,
        failedRecords
    };
}
