use std::process::Command;
use std::env;

fn main() {
    println!("☢️ OppenAgent Initializing...");

    let args: Vec<String> = env::args().collect();
    
    let windows: i32 = args.get(1).and_then(|s| s.parse().ok()).unwrap_or(4);
    let tabs: i32 = args.get(2).and_then(|s| s.parse().ok()).unwrap_or(10);
    let workspace = args.get(3).map(|s| s.as_str()).unwrap_or(".");
    let cmd = args.get(4).map(|s| s.as_str()).unwrap_or("grok");

    if cfg!(target_os = "windows") {
        for _w in 1..=windows {
            let mut wt_args = vec!["-w".to_string(), "-1".to_string()];
            
            for t in 0..tabs {
                wt_args.push("nt".to_string());
                wt_args.push("-d".to_string());
                wt_args.push(workspace.to_string());
                wt_args.push("cmd".to_string());
                wt_args.push("/k".to_string());
                wt_args.push(cmd.to_string());
                if t < tabs - 1 {
                    wt_args.push(";".to_string());
                }
            }
            
            Command::new("wt")
                .args(&wt_args)
                .spawn()
                .expect("Failed to spawn wt");
        }
    } else {
        println!("Non-Windows detected. Use bash script for tmux implementation.");
    }

    println!("BOOM: Swarm deployed.");
}
