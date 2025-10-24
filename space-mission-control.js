// Task 1: Declare The Task Array and The Interval ID
// TODO: Begin by declaring an array to hold your one-time tasks (oneTimeTasks)
// and variables for any interval IDs you'll need for continuous tasks (monitoringIntervalId).
const oneTimeTasks = [];
let monitoringIntervalId = null;

// ---
// Task 2: Add One-Time Task Function
// TODO: Write a function named 'addOneTimeTask' that accepts a function ('func') and a delay ('delay')
// as parameters. This function should push these parameters into the oneTimeTasks array.
function addOneTimeTask(func, delay, data) {
  oneTimeTasks.push({
	func,
	delay,
	data // Include optional data for the function
  });
  console.log(`Task added: ${func.name || "anonymous"} to execute in ${delay}ms`);
}

// ---
// Task 3: Run One-Time Tasks Function
// TODO: Create a function named 'runOneTimeTasks' that iterates over the 'oneTimeTasks' array
// and uses 'setTimeout' to schedule each task according to its delay.
function runOneTimeTasks() {
  console.log("\n--- Starting One-Time Tasks ---");
  oneTimeTasks.forEach(task => {
	// Schedule each task using its specified delay
	setTimeout(() => {
	  // Execute the function, passing the data as a parameter only if it was provided
	  if (Object.prototype.hasOwnProperty.call(task, "data") && task.data !== undefined) {
		task.func(task.data);
	  } else {
		task.func();
	  }
	}, task.delay);
  });
  // Clear the array after scheduling to prevent accidental re-runs
  oneTimeTasks.length = 0;
}

// ---
// Task 4: Start Monitoring Function
// TODO: Write a function named 'startMonitoring' that uses 'setInterval' to simulate continuous monitoring.
// This function should print a message every few seconds and store the interval ID in 'monitoringIntervalId'.
function startMonitoring(interval = 2000) {
  if (monitoringIntervalId) {
	console.log("Monitoring is already running.");
	return;
  }

  const monitorCheck = () => {
	const timestamp = new Date().toLocaleTimeString();
	// Print a message every few seconds to simulate continuous monitoring
	console.log(`[${timestamp}] Continuous monitoring: Space station conditions are green.`);
  };

  // Use setInterval to simulate continuous monitoring
  monitoringIntervalId = setInterval(monitorCheck, interval);
  console.log(`Continuous monitoring started with Interval ID: ${monitoringIntervalId}`);
}

// ---
// Task 5: Stop Monitoring Function
// TODO: Implement a function named 'stopMonitoring' that stops the continuous monitoring
// by using 'clearInterval' on 'monitoringIntervalId'.
function stopMonitoring() {
  if (monitoringIntervalId !== null) {
	// Stop the continuous monitoring using the saved ID
	clearInterval(monitoringIntervalId);
	console.log(`\nMonitoring stopped. Cleared Interval ID: ${monitoringIntervalId}`);
	monitoringIntervalId = null; // Reset the ID
  } else {
	console.log("Monitoring is not currently running.");
  }
}

// ---
// Task 6: Start Countdown Function
// TODO: Create a function named 'startCountdown' that takes a duration parameter.
// Use 'setInterval' to decrease the countdown every second and print the remaining time.
// Use 'clearInterval' to stop the countdown when it reaches zero, printing a "Liftoff!" message.
function startCountdown(duration) {
  let remaining = Number(duration) || 0; // The countdown value in seconds
  const countdownIntervalId = setInterval(() => {
	if (remaining > 0) {
	  console.log(`T-minus ${remaining} seconds...`);
	  remaining--;
	} else {
	  // Stop the countdown when it reaches zero
	  clearInterval(countdownIntervalId);
	  console.log("Liftoff!");
	}
  }, 1000); // Run every 1000ms (1 second)
}

// ---
// Helper functions for pre-launch activities
function preLaunchSystemCheck(data) {
  console.log(`[PRE-LAUNCH] Running system check for: ${data.system}`);
}

function commsCheck() {
  console.log("[PRE-LAUNCH] Communications established and verified.");
}

// Task 7: Schedule Pre-Launch Activities and Launch
// TODO: Use the functions you've created to schedule the pre-launch system check,
// start and stop monitoring, and execute the countdown.
function scheduleMission() {
  console.log("\n--- Scheduling Pre-Launch Activities & Launch ---");

  // 1. Start continuous monitoring early (e.g., 4s interval)
  startMonitoring(4000);

  // 2. Schedule pre-launch system checks
  addOneTimeTask(preLaunchSystemCheck, 2000, { system: "Guidance" }); // T + 2s
  addOneTimeTask(commsCheck, 4000); // T + 4s
  addOneTimeTask(preLaunchSystemCheck, 6000, { system: "Power Systems" }); // T + 6s

  // 3. Start the countdown after the first few checks are done
  const countdownDuration = 10; // 10 seconds countdown
  const countdownDelay = 7000; // Start countdown after 7 seconds
  // Pass the duration as the task data so startCountdown receives it
  addOneTimeTask(startCountdown, countdownDelay, countdownDuration);

  // 4. Schedule to stop monitoring right after the 'Liftoff!' message
  // (approx 7s start delay + 10s countdown + 2s buffer)
  const stopMonitoringDelay = countdownDelay + countdownDuration * 1000 + 2000;
  addOneTimeTask(stopMonitoring, stopMonitoringDelay);

  // Run all scheduled one-time tasks
  runOneTimeTasks();
}

// ---
// Task 8: Execute Your Script
// TODO: Run your script and watch your space mission come to life!
scheduleMission();
